# City Chicken — Prototype « Espace restaurant » (PRIVÉ)

> ⚠️ **Ne pas publier.** Ce dossier est un prototype de travail. Il n'est **pas** lié
> depuis le site public et **ne doit pas être mis en ligne** tant que le rendu n'est
> pas validé. Le site que voit le client (`../index.html`) n'est pas modifié.

## C'est quoi

Une maquette fonctionnelle de prise de commande **sans WhatsApp** :

- **`commander.html`** — côté client : menu avec prix à jour, panier, envoi de commande.
- **`admin.html`** — côté patron : login, commandes **en temps réel** (avec son + alerte),
  gestion des états (Nouvelle → En préparation → Prête → Remise), et **éditeur menu & prix**.
- **`menu.js`** — la carte (données). **`store.js`** — la « base » locale + synchro temps réel.

## Comment tester « en dehors » (en local, sur ton ordi)

1. Ouvre **`admin.html`** dans ton navigateur (double-clic). Mot de passe : **`citychicken`**.
2. Dans un **2ᵉ onglet**, ouvre **`commander.html`**.
3. Passe une commande côté client → elle apparaît **toute seule** dans l'Admin, avec un *ding* 🔔.
4. Onglet Admin → **« Menu & prix »** : change un prix, **Enregistre** → le prix change côté client.

> 💡 Le mieux est d'ouvrir les deux pages **dans le même navigateur** (la synchro temps réel
> se fait entre les onglets du même appareil).

## Limites du prototype (assumées)

- Les commandes circulent entre **onglets d'un même appareil**, pas encore d'un **vrai téléphone
  client** vers une **tablette** distante.
- Le login est une simple vérification locale (pas une vraie sécurité).

## L'étape « vraie version » (quand tu valides)

On remplace `store.js` (stockage local) par **Supabase** :
- commandes synchronisées entre **appareils différents** (téléphone client → tablette resto) ;
- **login réellement sécurisé** (seul le patron entre) ;
- l'interface (`admin.html` / `commander.html`) ne bouge quasiment pas — c'est surtout un raccordement.

Puis on intègre la commande dans le vrai site `index.html` (retrait de WhatsApp) et on publie.
