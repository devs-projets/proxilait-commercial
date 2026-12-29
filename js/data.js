/* Contenu du prototype. Tout ce qui est modifiable est ici.
   Sources : captures de l'application, business plan 2027-2030 (brouillon), site A'mansi. */
window.PX = window.PX || {};

PX.data = {
  categories: [
    { id: 'yaourt', name: 'Yaourts et caillé', tint: '#e9f3e4' },
    { id: 'lait', name: 'Lait frais', tint: '#e4eff6' },
    { id: 'frais', name: 'Fromages frais', tint: '#fff1cf' },
    { id: 'sec', name: 'Tchoukou et secs', tint: '#f5e4cc' },
    { id: 'beurre', name: 'Beurres', tint: '#fdeab8' }
  ],

  /* prix null = pas encore publié dans l'application */
  products: [
    { id: 'yaourt-nature', name: 'Yaourt nature', cat: 'yaourt', img: 'yaourt', popular: true,
      desc: 'Le yaourt au lait local, le produit le plus acheté par les familles interrogées à Niamey. À savourer seul ou avec la boule de mil.',
      variants: [{ f: '33 cl', p: null }, { f: '50 cl', p: 750 }, { f: '1 L', p: null }], start: 1 },
    { id: 'kindirmou', name: 'Kindirmou, lait caillé', cat: 'yaourt', img: 'kindirmou', popular: true,
      desc: 'Le lait caillé traditionnel, en pot. Idéal pour accompagner le mil.',
      variants: [{ f: '500 g', p: 1000 }, { f: '1 kg', p: null }], start: 0 },
    { id: 'manshanou', name: 'Manshanou, beurre clarifié', cat: 'beurre', img: 'manshanou', popular: true,
      desc: 'Le beurre clarifié au parfum de noisette, que la laiterie surnomme « l’or liquide ».',
      variants: [{ f: '33 cl', p: 2000 }, { f: '50 cl', p: null }, { f: '1 L', p: 6000 }], start: 0 },
    { id: 'fromage-frais', name: 'Fromage frais nature', cat: 'frais', img: 'frais', popular: true,
      desc: 'Un fromage frais doux, à manger en salade, sur du pain ou avec des dattes.',
      variants: [{ f: '200 g', p: null }, { f: '400 g', p: 2000 }, { f: '1 kg', p: null }], start: 1 },
    { id: 'tchoukou-epais', name: 'Tchoukou épais', cat: 'sec', img: 'tchoukou', popular: true,
      desc: 'Le fromage sec traditionnel du Niger, en version généreuse (« Toukoudi »). Se conserve bien et voyage bien.',
      variants: [{ f: '150 g', p: null }, { f: '400 g', p: 3000 }], start: 1 },
    { id: 'lait-frais', img: 'lait-frais', name: 'Lait frais pasteurisé', cat: 'lait', art: 'bottle', color: '#3a7ca5',
      desc: 'Lait local pasteurisé. Deuxième produit le plus acheté dans notre enquête.',
      variants: [{ f: '50 cl', p: null }, { f: '1 L', p: null }], start: 0 },
    { id: 'yaourt-sucre', img: 'yaourt-sucre', name: 'Yaourt sucré', cat: 'yaourt', art: 'bottle', color: '#c4582f',
      desc: 'La version sucrée du yaourt au lait local.',
      variants: [{ f: '33 cl', p: null }, { f: '50 cl', p: null }, { f: '1 L', p: null }], start: 1 },
    { id: 'degue', name: 'Dégué (thiakry)', cat: 'yaourt', art: 'tub', color: '#8a5a2b',
      desc: 'Lait caillé et grumeaux de mil : le dessert qui rafraîchit.',
      variants: [{ f: '33 cl', p: null }, { f: '50 cl', p: null }, { f: '1 L', p: null }], start: 1 },
    { id: 'frais-sucre', img: 'frais-sucre', name: 'Fromage frais sucré', cat: 'frais', art: 'pouch', color: '#c4582f',
      desc: 'Fromage frais légèrement sucré.', variants: [{ f: '200 g', p: null }, { f: '400 g', p: null }, { f: '1 kg', p: null }], start: 1 },
    { id: 'frais-sale', name: 'Fromage frais salé', cat: 'frais', art: 'pouch', color: '#3a7ca5',
      desc: 'Fromage frais salé, parfait à griller.', variants: [{ f: '200 g', p: null }, { f: '400 g', p: null }, { f: '1 kg', p: null }], start: 1 },
    { id: 'frais-moringa', name: 'Fromage herbes, ail et moringa', cat: 'frais', art: 'pouch', color: '#4d7c2a', isNew: true,
      desc: 'Une création qui marie le fromage frais aux herbes, à l’ail et aux feuilles de moringa.', variants: [{ f: 'Format à préciser', p: null }], start: 0 },
    { id: 'frais-sorgho', name: 'Fromage coloré au sorgho', cat: 'frais', art: 'pouch', color: '#9b1d2a', isNew: true,
      desc: 'Sa couleur vient du sorgho rouge.', variants: [{ f: 'Format à préciser', p: null }], start: 0 },
    { id: 'tchoukou-fin', name: 'Tchoukou fin nature', cat: 'sec', art: 'pouch', color: '#a9741e',
      desc: 'Fines feuilles de fromage sec, croquantes.', variants: [{ f: '50 g', p: null }], start: 0 },
    { id: 'tchoukou-sucre', name: 'Tchoukou fin sucré', cat: 'sec', art: 'pouch', color: '#b0435a',
      desc: 'La version sucrée du tchoukou fin.', variants: [{ f: '50 g', p: null }], start: 0 },
    { id: 'doungoule', name: 'Doungoulé, beurre', cat: 'beurre', art: 'jar', color: '#c98a1c',
      desc: 'Beurre traditionnel en pot.', variants: [{ f: '250 g', p: null }, { f: '1 kg', p: null }], start: 0 }
  ],

  shops: [
    { id: 'amansi', name: 'A’mansi Shop', kind: 'Laiterie partenaire', tagline: 'Le bon goût du lait local',
      about: 'Transformation fromagère et laitière du terroir nigérien. La Laiterie Fromagerie A’mansi est à l’origine de Proxilait ; elle y est aujourd’hui un transformateur partenaire.',
      address: '11770, boulevard Mali Béro, Niamey', hoursText: 'Lundi au samedi, de 9 h à 19 h', hours: { days: [1,2,3,4,5,6], from: 9, to: 19 },
      phone: '+227 87 51 11 11', certified: true, banner: 'assets/img/banniere-amansi.jpg', color: '#7f1018', catalogue: true },
    { id: 'satu', name: 'Satu Market', kind: 'Point de vente', address: 'Quartier Cité Satu, Niamey', certified: true, color: '#0b5c42' },
    { id: 'refell', name: 'Refell', kind: 'Point de vente', address: 'Terrain musulman, Niamey', certified: true, color: '#c4582f' }
  ],

  partners: ['ANSI', 'Enabel', 'CISV', 'Africa ’70', 'RECA Niger', 'IP Lait', 'RBM', 'SNV'],

  figures: [
    { n: 60, label: 'producteurs' }, { n: 4, label: 'collecteurs indépendants' },
    { n: 25, label: 'points de vente' }, { n: 200, plus: true, label: 'personnes formées, dont 95 % de femmes' }
  ],

  survey: {
    size: 244,
    wishes: [
      { label: 'Connaître les prix', v: 71, more: true },
      { label: 'Trouver le point de vente', v: 57, more: true },
      { label: 'Voir les promotions', v: 48, more: true },
      { label: 'Commander en ligne', v: 26.4 },
      { label: 'Tracer le produit', v: 19.4 }
    ]
  },

  testimonials: [
    { q: 'Depuis que je travaille avec A’mansi, mon lait est valorisé à sa juste valeur.', who: 'Adamou Moussa', role: 'Éleveur, région de Tillabéri', icon: 'cow', tone: 'terre' },
    { q: 'A’mansi a changé notre façon de travailler.', who: 'Halima Maïga', role: 'Éleveuse, région de Dosso', icon: 'leaf', tone: 'vert' },
    { q: 'En tout cas pour le sourire de toute la famille.', who: 'Boubacar Soumaila', role: 'Commentaire Facebook', icon: 'users', tone: 'soleil' }
  ],

  roadmap: [
    { when: 'Nov. à déc. 2026', title: 'Préparation', text: 'Financement, premiers partenariats, tests de l’application et pré-lancement.', now: true },
    { when: 'Janvier 2027', title: 'Lancement à Niamey', text: 'Cinq points de vente aménagés et une équipe de dix personnes.' },
    { when: 'Janv. à mars 2027', title: 'Premiers partenaires', text: 'Quatre boutiques en ligne et quatre contrats de distribution, formations et dégustations.' },
    { when: 'Avril à juin 2027', title: 'Montée en puissance', text: 'Sept partenaires, animations dans les foires et programme de fidélité.' },
    { when: 'Juil. à sept. 2027', title: 'Pleine capacité', text: 'Huit partenaires et un réseau consolidé.' },
    { when: '2028', title: 'Un million d’articles', text: 'L’objectif annuel du réseau de distribution.' }
  ],

  news: [
    { slug: 'pathways', date: '10 décembre 2026', tag: 'Formation', art: 'transformer',
      title: 'Trois femmes migrantes diplômées de la laiterie A’mansi grâce au projet Pathways to Protection' },
    { slug: 'formation-niamey', date: '21 septembre 2026', tag: 'Formation', art: 'vendre',
      title: 'Proxilait outille les acteurs de la filière lait lors d’une session de formation à Niamey' },
    { slug: 'gitex', date: '12 mars 2025', tag: 'Événement', art: 'collecter',
      title: 'A’mansi met en lumière l’innovation laitière africaine à GITEX Africa' }
  ],

  faq: [
    { g: 'Acheter', q: 'L’application est-elle gratuite ?', a: 'Oui, le téléchargement et l’usage sont gratuits pour le consommateur.' },
    { g: 'Acheter', q: 'Comment payer ma commande ?', a: 'Par mobile money (Nita ou Amanata) ou directement au point de vente.' },
    { g: 'Acheter', q: 'Faut-il un compte ?', a: 'Vous pouvez parcourir les produits sans compte. Il en faut un pour commander.' },
    { g: 'Acheter', q: 'Dans quelle ville commence Proxilait ?', a: 'À Niamey en priorité, à partir de janvier 2027.' },
    { g: 'Vendre', q: 'Combien coûte une boutique en ligne ?', a: '25 000 FCFA par mois. Elle comprend votre vitrine, votre catalogue, vos stocks et votre tableau de bord.' },
    { g: 'Vendre', q: 'Comment fonctionne le contrat de distribution ?', a: '100 000 FCFA par mois pour accéder au réseau de points de vente, plus 25 FCFA par article réellement vendu.' },
    { g: 'Vendre', q: 'Qui peut devenir partenaire ?', a: 'Les transformateurs de lait et les distributeurs : laiteries, épiceries, supermarchés et relais commerciaux.' },
    { g: 'À propos', q: 'Quel est le lien avec A’mansi ?', a: 'La Fromagerie A’mansi est à l’origine du projet. Proxilait prend son indépendance, et A’mansi y devient un transformateur partenaire.' },
    { g: 'À propos', q: 'Comment mes données sont-elles protégées ?', a: null }
  ],

  jobs: [
    { title: 'Développeur mobile et web', count: 1, team: 'tech', text: 'Fait évoluer l’application Android et iOS, le site et les services.' },
    { title: 'Administrateur de plateforme', count: 1, team: 'tech', text: 'Comptes partenaires, catalogue, données et suivi de l’hébergement.' },
    { title: 'Responsable distribution', count: 1, team: 'terrain', text: 'Points de vente, tournées de livraison et chaîne du froid.' },
    { title: 'Commercial', count: 1, team: 'terrain', text: 'Recrute et forme les partenaires, suit leurs comptes.' },
    { title: 'Gérant de boutique', count: 5, team: 'terrain', text: 'Stocks, caisse et confirmation des ventes dans l’application.' },
    { title: 'Chauffeur livreur', count: 1, team: 'terrain', text: 'Livre les points de vente et les clients.' }
  ]
};
