/* ============================================================
   City Chicken — Données du menu (prototype)
   Source unique de la carte. L'espace Admin peut modifier ces
   données (nom, prix, dispo) ; les changements sont enregistrés
   en local et relus par la page client.
   ============================================================ */
window.CC_MENU_DEFAULT = {
  categories: [
    {
      id: 'assiettes', label: 'Nos assiettes', type: 'cards',
      note: 'Assiettes servies avec garniture — frites, riz ou salade selon votre choix.',
      items: [
        { id: 'a-mixte',  name: 'Assiette Mixte',     desc: "L'assortiment maison, généreux.", price: 15, img: 'c-mixte.png',     available: true },
        { id: 'a-demi',   name: '½ Poulet piquant',   desc: 'Demi-poulet braisé, mariné relevé.', price: 12, img: 'c-demi.png',  available: true },
        { id: 'a-ailes',  name: 'Ailes de poulet',    desc: 'Croustillantes, dorées au charbon.', price: 12, img: 'c-ailes.png', available: true },
        { id: 'a-pilon',  name: '3 Pilons de poulet', desc: "Tendres et fondants à l'os.", price: 12, img: 'c-pilon.png',        available: true },
        { id: 'a-ribs',   name: '3 Ribs de poulet',   desc: 'Marinés, grillés, irrésistibles.', price: 12, img: 'c-ribs.png',    available: true },
        { id: 'a-cuisse', name: 'Cuisse de poulet',   desc: 'La pièce signature, juteuse.', price: 12, img: 'c-cuisse.png',       available: true },
        { id: 'a-haut',   name: '2 Hauts de cuisse',  desc: 'Charnus et savoureux.', price: 12, img: 'c-hautcuisse.png',          available: true },
        { id: 'a-saus',   name: 'Assiette saucisse',  desc: 'Saucisses de poulet grillées.', price: 12, img: 'c-saucisse.png',    available: true },
        { id: 'a-filet',  name: 'Filet de poulet',    desc: '100% filet, tendre et léger.', price: 12, img: 'c-filet.png',        available: true }
      ]
    },
    {
      id: 'menus', label: 'Menus & nouveautés', type: 'cards',
      items: [
        { id: 'm-fam',  name: 'Menu Familial', desc: 'Poulet mixte, pomme de terre, riz & salade. À partager.', price: 30, img: 'c-mixte.png',     badge: 'Familial', available: true },
        { id: 'm-etu',  name: 'Menu Étudiant', desc: '3 pilons + frite, ou 5 ailes + frite.', price: 8, img: 'c-pilon.png',                          badge: 'Étudiant', available: true },
        { id: 'm-tac',  name: 'Tacos',         desc: 'Garni au poulet braisé. +1€ avec frite.', price: 7, img: 'c-filet.png',                        badge: 'Nouveau',  available: true },
        { id: 'm-kap',  name: 'Kapsalon',      desc: 'Frites, poulet, fromage fondu & sauce.', price: 8, img: 'c-hautcuisse.png',                    badge: 'Nouveau',  available: true }
      ]
    },
    {
      id: 'sandwichs', label: 'Sandwichs & durums', type: 'cards',
      note: 'Tous nos durums : +1€ avec frite.',
      items: [
        { id: 's-blanc', name: 'Durum Blanc de poulet', desc: 'Garni au filet de poulet braisé.', price: 7, img: 'c-filet.png',     available: true },
        { id: 's-haut',  name: 'Durum Haut de cuisse',  desc: 'Généreux, viande fondante.', price: 7, img: 'c-hautcuisse.png',       available: true },
        { id: 's-saus',  name: 'Durum Saucisses',       desc: 'Saucisses de poulet grillées.', price: 7, img: 'c-saucisse.png',      available: true }
      ]
    },
    {
      id: 'emporter', label: 'À emporter (au kg)', type: 'list',
      items: [
        { id: 'k-roti',    name: 'Poulet rôti',    price: 12, unit: '/ kg', available: true },
        { id: 'k-piquant', name: 'Poulet piquant', price: 12, unit: '/ kg', available: true },
        { id: 'k-ailes',   name: 'Ailes de poulet', price: 15, unit: '/ kg', available: true },
        { id: 'k-pilons',  name: 'Pilons de poulet', price: 15, unit: '/ kg', available: true },
        { id: 'k-cuisse',  name: 'Cuisse de poulet', price: 15, unit: '/ kg', available: true },
        { id: 'k-haut',    name: 'Haut de cuisse',  price: 15, unit: '/ kg', available: true },
        { id: 'k-ribs',    name: 'Ribs de poulet',  price: 15, unit: '/ kg', available: true },
        { id: 'k-filet',   name: 'Filet piquant',   price: 4.5, unit: '/ pc', available: true },
        { id: 'r-pdt',     name: 'Pomme de terre rissolée', price: 8, unit: '/ kg', available: true },
        { id: 'r-frite',   name: 'Ravier de frite', price: 4, available: true },
        { id: 'r-salade',  name: 'Ravier de salade', price: 4, available: true },
        { id: 'r-riz',     name: 'Ravier de riz aux légumes', price: 4, available: true }
      ]
    },
    {
      id: 'extras', label: 'Suppléments & boissons', type: 'list',
      items: [
        { id: 'x-demi',   name: 'Supplément demi poulet', price: 6, available: true },
        { id: 'x-filet',  name: 'Supplément filet piquant', price: 4.5, available: true },
        { id: 'x-cuisse', name: 'Supplément cuisse', price: 3, available: true },
        { id: 'x-ribs',   name: 'Supplément ribs', price: 2, available: true },
        { id: 'x-ailes',  name: 'Supplément ailes', price: 1.5, available: true },
        { id: 'b-boisson', name: 'Boisson fraîche', price: 2, available: true },
        { id: 'b-napo',   name: 'Sauce napolitaine', price: 1.5, available: true },
        { id: 'b-champ',  name: 'Sauce crème champignon', price: 1.5, available: true },
        { id: 'b-sauce',  name: 'Sauce (au choix)', price: 1, available: true },
        { id: 'b-pain',   name: 'Pain', price: 1, available: true },
        { id: 'b-tira',   name: 'Tiramisu maison', price: 4, available: true }
      ]
    }
  ]
};
