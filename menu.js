/* ============================================================
   City Chicken — Données du menu (commande en ligne)
   Source unique des plats commandables sur le site.
   L'espace Admin (proto/) peut modifier nom / prix / dispo ;
   les changements sont relus par le site.
   NB : « À emporter au kg » et « Suppléments & boissons » restent
   en liste tarifaire d'affichage dans index.html (non commandables).
   ============================================================ */
window.CC_MENU_DEFAULT = {
  categories: [
    {
      id: 'assiettes', label: 'Nos assiettes', type: 'cards',
      note: 'Assiettes servies avec garniture — frites, riz ou salade selon votre choix.',
      items: [
        { id: 'a-mixte',  name: 'Assiette Mixte',     desc: "L'assortiment maison : un peu de tout, généreux.", price: 15, img: 'c-mixte.png',     available: true },
        { id: 'a-demi',   name: '½ Poulet piquant',   desc: 'Un demi-poulet braisé, mariné relevé.',            price: 12, img: 'c-demi.png',      available: true },
        { id: 'a-ailes',  name: 'Ailes de poulet',    desc: 'Croustillantes, dorées au charbon.',               price: 12, img: 'c-ailes.png',     available: true },
        { id: 'a-pilon',  name: '3 Pilons de poulet', desc: "Tendres et fondants à l'os.",                       price: 12, img: 'c-pilon.png',     available: true },
        { id: 'a-ribs',   name: '3 Ribs de poulet',   desc: 'Marinés, grillés, irrésistibles.',                 price: 12, img: 'c-ribs.png',      available: true },
        { id: 'a-cuisse', name: 'Cuisse de poulet',   desc: 'La pièce signature, juteuse à souhait.',            price: 12, img: 'c-cuisse.png',    available: true },
        { id: 'a-haut',   name: '2 Hauts de cuisse',  desc: 'Charnus et savoureux.',                             price: 12, img: 'c-hautcuisse.png', available: true },
        { id: 'a-saus',   name: 'Assiette saucisse',  desc: 'Saucisses de poulet grillées.',                     price: 12, img: 'c-saucisse.png',  available: true },
        { id: 'a-filet',  name: 'Filet de poulet',    desc: '100% filet, tendre et léger.',                      price: 12, img: 'c-filet.png',     available: true }
      ]
    },
    {
      id: 'menus', label: 'Menus & nouveautés', type: 'cards',
      items: [
        { id: 'm-fam', name: 'Menu Familial', desc: 'Mélange poulet mixte, pomme de terre, riz & salade. À partager.', price: 30, img: 'c-mixte.png',     badge: 'Familial', available: true },
        { id: 'm-etu', name: 'Menu Étudiant', desc: '3 pilons + frite, ou 5 ailes + frite.',                          price: 8,  img: 'c-pilon.png',     badge: 'Étudiant', available: true },
        { id: 'm-tac', name: 'Tacos',         desc: 'Garni au poulet braisé. +1€ avec frite.',                        price: 7,  img: 'c-filet.png',     badge: 'Nouveau',  available: true },
        { id: 'm-kap', name: 'Kapsalon',      desc: 'Frites, poulet, fromage fondu & sauce.',                         price: 8,  img: 'c-hautcuisse.png', badge: 'Nouveau',  available: true }
      ]
    },
    {
      id: 'sandwichs', label: 'Sandwichs & durums', type: 'cards',
      note: 'Tous nos sandwichs / durums : +1€ avec frite.',
      items: [
        { id: 's-blanc', name: 'Blanc de poulet', desc: 'Durum garni au filet de poulet braisé.', price: 7, img: 'c-filet.png',     available: true },
        { id: 's-haut',  name: 'Haut de cuisse',  desc: 'Durum généreux, viande fondante.',        price: 7, img: 'c-hautcuisse.png', available: true },
        { id: 's-saus',  name: 'Saucisses',       desc: 'Durum aux saucisses de poulet grillées.', price: 7, img: 'c-saucisse.png',  available: true }
      ]
    }
  ]
};
