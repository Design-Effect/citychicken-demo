/* ============================================================
   City Chicken — Moteur de stockage local (prototype)
   - Persiste les commandes et le menu dans le navigateur (localStorage)
   - Synchronise en TEMPS RÉEL entre les onglets/fenêtres du même
     appareil (BroadcastChannel) -> la commande passée côté client
     apparaît instantanément côté Admin.

   NOTE : ceci est un prototype « hors ligne », parfait pour préparer
   et tester. Pour que les commandes circulent d'un VRAI téléphone
   client vers la tablette du resto (appareils différents) + une vraie
   sécurité du login, on remplacera cette couche par Supabase. L'API
   ci-dessous (CCStore.addOrder, getOrders, ...) restera identique.
   ============================================================ */
(function () {
  const K_ORDERS = 'cc_orders';
  const K_MENU   = 'cc_menu';
  const channel  = ('BroadcastChannel' in window) ? new BroadcastChannel('citychicken') : null;
  const listeners = {}; // event -> [cb]

  function read(key, fallback) {
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
    catch (e) { return fallback; }
  }
  function write(key, val) { localStorage.setItem(key, JSON.stringify(val)); }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  function emit(event) {
    (listeners[event] || []).forEach(cb => { try { cb(); } catch (e) {} });
  }
  function broadcast(event) {
    emit(event);
    if (channel) channel.postMessage({ event });
  }

  if (channel) channel.onmessage = (m) => { if (m.data && m.data.event) emit(m.data.event); };
  // Repli si BroadcastChannel indisponible : évènement natif entre onglets
  window.addEventListener('storage', (e) => {
    if (e.key === K_ORDERS) emit('orders');
    if (e.key === K_MENU)   emit('menu');
  });

  // ---- Menu ----
  function getMenu() {
    const saved = read(K_MENU, null);
    return saved || clone(window.CC_MENU_DEFAULT);
  }
  function saveMenu(menu) { write(K_MENU, menu); broadcast('menu'); }
  function resetMenu() { localStorage.removeItem(K_MENU); broadcast('menu'); }

  // ---- Commandes ----
  function getOrders() { return read(K_ORDERS, []); }

  function nextCode(orders) {
    // Numéro du jour : #01, #02... réinitialisé chaque jour
    const today = new Date().toISOString().slice(0, 10);
    const n = orders.filter(o => (o.createdAt || '').slice(0, 10) === today).length + 1;
    return '#' + String(n).padStart(2, '0');
  }

  function addOrder(order) {
    const orders = getOrders();
    const full = Object.assign({
      id: 'o_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7),
      code: nextCode(orders),
      status: 'nouvelle',
      createdAt: new Date().toISOString()
    }, order);
    orders.push(full);
    write(K_ORDERS, orders);
    broadcast('orders');
    return full;
  }

  function setStatus(id, status) {
    const orders = getOrders();
    const o = orders.find(x => x.id === id);
    if (o) { o.status = status; o.updatedAt = new Date().toISOString(); write(K_ORDERS, orders); broadcast('orders'); }
  }

  function clearOrders() { write(K_ORDERS, []); broadcast('orders'); }

  function on(event, cb) {
    (listeners[event] = listeners[event] || []).push(cb);
  }

  // ---- Utilitaires ----
  function euro(n) {
    if (typeof n !== 'number' || isNaN(n)) return '—';
    return (Number.isInteger(n) ? String(n) : n.toFixed(2).replace('.', ',')) + '€';
  }

  window.CCStore = {
    getMenu, saveMenu, resetMenu,
    getOrders, addOrder, setStatus, clearOrders,
    on, euro
  };
})();
