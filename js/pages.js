/* Pages de fond : plateforme, métiers, tarifs, impact, soutien, développeurs, équipe, à propos, etc. */
(() => {
const PX = window.PX, D = PX.data, A = PX.art;
const { $, $$, calme, fcfa, esc, sansAccent, accordeon, aCompleter, champ, formulaire, ouvrir } = PX.ui;
const i = A.icon;
const { APPSTORE, PLAY } = PX.magasins;

/* ---------- « Poursuivre la visite » : chaque page mène à la suivante ---------- */
const VISITE = [
  ['#/plateforme', 'La plateforme', 'Ce que l’application sait faire, métier par métier.', 'vert', 'vendre'],
  ['#/marche', 'Le marché', 'Les produits et les boutiques de Niamey.', 'soleil', 'savourer'],
  ['#/pour/consommateurs', 'Pour les familles', 'Du lait local sans courir toute la ville.', 'indigo', 'savourer'],
  ['#/pour/eleveurs', 'Pour les éleveurs', 'Faire connaître et collecter son lait.', 'vert', 'elever'],
  ['#/pour/transformateurs', 'Pour les laiteries', 'Une vitrine et un réseau de vente.', 'terre', 'transformer'],
  ['#/pour/boutiques', 'Pour les boutiques', 'Des rayons qui ne restent pas vides.', 'indigo', 'vendre'],
  ['#/partenaires', 'Les tarifs', 'Deux offres affichées et un simulateur.', 'terre', 'vendre'],
  ['#/impact', 'Notre impact', 'Revenus, emplois, souveraineté et climat.', 'vert', 'collecter'],
  ['#/soutenir', 'Nous soutenir', 'Ce qui existe, ce qu’il reste à financer, les risques.', 'indigo', 'collecter'],
  ['#/developpeurs', 'Développeurs', 'La technique et les défis à relever.', 'vert', 'transformer'],
  ['#/equipe', 'Rejoindre l’équipe', 'Dix postes pour lancer Proxilait.', 'soleil', 'elever'],
  ['#/apropos', 'Notre histoire', 'D’une laiterie à une plateforme pour toute la filière.', 'terre', 'transformer'],
  ['#/actualites', 'Actualités', 'Les dernières nouvelles de la filière.', 'indigo', 'vendre'],
  ['#/faq', 'Questions fréquentes', 'Les réponses avant de vous lancer.', 'vert', 'savourer'],
  ['#/contact', 'Nous contacter', 'Écrivez-nous ou appelez-nous.', 'terre', 'collecter']
];
const suite = ici => {
  const k = VISITE.findIndex(v => v[0] === ici);
  const [href, titre, texte, ton, scene] = VISITE[(k + 1) % VISITE.length];
  return `<aside class="suite suite--${ton}"><a class="wrap suite__lien" href="${href}">
    <div><p>Poursuivre la visite</p><h2>${titre}</h2><span>${texte}</span></div>
    <div class="suite__image">${A.scene(scene)}</div><span class="suite__fleche">${i('right')}</span></a></aside>`;
};
const titreSection = (t, chapo = '') => `<div class="titre-section"><h2>${t}</h2>${chapo ? `<p class="chapo">${chapo}</p>` : ''}</div>`;

/* ============================== La plateforme ============================== */
const ROLES_APP = [
  ['consommateur', 'Familles', 'Voir, comparer, commander', ['Les produits disponibles, avec leurs prix', 'La liste des points de vente et leurs horaires', 'Le panier et la commande depuis le téléphone', 'Le paiement par Nita, Amanata ou sur place'], '#/pour/consommateurs'],
  ['transformateur', 'Laiteries', 'Produire et vendre', ['Publier son catalogue et ses stocks', 'Déclarer sa production et commander du lait', 'Suivre ses commandes et ses statistiques', 'Retrouver les centres de collecte'], '#/pour/transformateurs'],
  ['boutique', 'Boutiques', 'Servir le quartier', ['Recevoir les commandes des clients', 'Tenir les stocks à jour', 'Être prévenu avant la rupture', 'Confirmer chaque vente'], '#/pour/boutiques'],
  ['eleveur', 'Éleveurs', 'En préparation', ['Déclarer le lait disponible', 'Indiquer où il se trouve', 'Planifier la collecte', 'Suivre ses livraisons'], '#/pour/eleveurs']
];
const CHAINE = [['users', 'Famille', 'commande depuis son téléphone'], ['store', 'Boutique', 'prépare et remet les produits'], ['factory', 'Laiterie', 'réapprovisionne la boutique'], ['truck', 'Collecte', 'apporte le lait à la laiterie'], ['cow', 'Éleveur', 'fournit le lait du jour']];
const ECRANS = [['accueil-app', 'Accueil'], ['marche', 'Le marché'], ['categories', 'Les catégories'], ['boutique', 'Une boutique'], ['produit', 'Un produit'], ['points-de-vente', 'Les points de vente'], ['transformateur', 'Espace laiterie']];

PX.route('/plateforme', {
  titre: 'La plateforme', sombre: true,
  render: () => `
  <section class="plat-hero"><div class="wrap">
    <h1>Une application, toute la filière</h1>
    <p class="chapo">Chaque métier y trouve son écran. La commande d’une famille devient un signal pour la boutique, la laiterie et, demain, l’éleveur.</p>
    <div class="plat" data-onglets>
      <div class="plat__onglets" role="tablist">${ROLES_APP.map(([id, nom, sous], k) => `<button role="tab" data-onglet="${id}" aria-selected="${!k}"><b>${nom}</b><span>${sous}</span></button>`).join('')}</div>
      ${ROLES_APP.map(([id, nom, sous, liste, lien], k) => `<div class="plat__panneau" role="tabpanel" data-panneau="${id}" ${k ? 'hidden' : ''}>
        <div><h2>${id === 'eleveur' ? 'Bientôt pour les éleveurs' : 'L’espace ' + nom.toLowerCase()}</h2><ul class="coches">${liste.map(x => `<li>${i(id === 'eleveur' ? 'clock' : 'check')}${x}</li>`).join('')}</ul><div class="actions"><a class="btn btn--lait" href="${lien}">En savoir plus</a></div></div>
        ${PX.telephone(id)}</div>`).join('')}
    </div>
  </div></section>

  <section class="trajet"><div class="wrap">
    ${titreSection('Ce qui se passe après un clic', 'La même commande sert à tous les maillons de la chaîne.')}
    <ol class="trajet__liste" data-vu>${CHAINE.map(([ico, t, d], k) => `<li style="--k:${k}"><span>${i(ico)}</span><b>${t}</b><p>${d}</p></li>`).join('')}</ol>
  </div></section>

  <section class="etats"><div class="wrap etats__grille">
    <div class="etats__col etats__col--ok"><h2>Disponible</h2><ul>${[['store', 'Boutiques en ligne et catalogues'], ['bag', 'Panier et commandes'], ['pin', 'Points de vente et horaires'], ['wallet', 'Paiement mobile ou sur place'], ['chart', 'Tableau de bord des laiteries'], ['drop', 'Liste des centres de collecte']].map(([c, t]) => `<li>${i(c)}${t}</li>`).join('')}</ul></div>
    <div class="etats__col"><h2>Prévu</h2><ul>${[['gift', 'Programme de fidélité à points'], ['shield', 'Traçabilité du lait jusqu’à la boutique'], ['cow', 'Module éleveur : volumes et collectes'], ['bell', 'Alertes de rupture et de promotion'], ['send', 'Parrainage et offres personnalisées']].map(([c, t]) => `<li>${i(c)}${t}</li>`).join('')}</ul>
      <p class="note">Calendrier détaillé à confirmer. Le programme de fidélité est annoncé pour le deuxième trimestre 2027.</p></div>
  </div></section>

  <section class="captures"><div class="wrap section-tete">${titreSection('Les vrais écrans', 'Des captures de l’application publiée. Touchez une image pour l’agrandir.')}
    <div class="rail-boutons"><button class="rond" data-rail="rail-ecrans" data-sens="-1" aria-label="Écrans précédents">${i('left')}</button><button class="rond" data-rail="rail-ecrans" data-sens="1" aria-label="Écrans suivants">${i('right')}</button></div></div>
    <div class="rail rail--ecrans" id="rail-ecrans">${ECRANS.map(([f, t]) => `<figure><button data-ecran="${f}" data-titre="${t}" aria-label="Agrandir l’écran : ${t}"><img src="assets/app/${f}.jpg" alt="Écran de l’application : ${t}" loading="lazy"></button><figcaption>${t}</figcaption></figure>`).join('')}</div>
  </section>
  ${PX.appel()}${suite('#/plateforme')}`,
  mount: main => {
    const stop = PX.animerTelephones(main);
    const clic = e => {
      const b = e.target.closest('[data-ecran]'); if (!b) return;
      $('#modale-corps').innerHTML = `<h2 id="modale-titre">${b.dataset.titre}</h2><img class="modale__ecran" src="assets/app/${b.dataset.ecran}.jpg" alt="Écran de l’application : ${b.dataset.titre}">`;
      ouvrir($('#modale'));
    };
    main.addEventListener('click', clic);
    return () => { stop(); main.removeEventListener('click', clic); };
  }
});

/* ============================== Les métiers ============================== */
const METIERS = {
  consommateurs: {
    ton: 'soleil', scene: 'savourer', tel: 'consommateur', nom: 'Familles',
    titre: 'Du lait frais, sans courir toute la ville',
    chapo: 'Voyez les prix et les points de vente avant de sortir, commandez, et récupérez près de chez vous.',
    actions: '<a class="btn btn--vert btn--xl" href="#/marche">Explorer le marché</a><a class="btn btn--trait btn--xl" href="' + PLAY + '" target="_blank" rel="noopener">Installer l’application</a>',
    journee: [['Le matin', 'Vous cherchez du yaourt. L’application montre qui en a et à quel prix.'], ['À midi', 'Vous remplissez votre panier et payez avec Nita ou Amanata.'], ['Le soir', 'Vous passez prendre la commande en rentrant, ou le tricycle vous l’apporte.']],
    atouts: [['search', 'Savoir avant de sortir', 'Prix et disponibilité affichés pour chaque boutique.'], ['pin', 'Acheter près de chez vous', 'La liste des points de vente avec leurs horaires.'], ['wallet', 'Payer comme vous voulez', 'Mobile money ou espèces au point de vente.'], ['gift', 'Être récompensé', 'Un programme de fidélité à points est prévu.']],
    preuve: ['71', 'Plus de 71 % des personnes interrogées placent le prix parmi les trois informations qu’elles attendent.', 'Enquête auprès de 244 consommateurs à Niamey'],
    faq: [0, 1, 2, 3]
  },
  eleveurs: {
    ton: 'vert', scene: 'elever', tel: 'eleveur', nom: 'Éleveurs',
    titre: 'Votre lait trouve preneur',
    chapo: 'Un module dédié est en préparation pour annoncer le lait disponible et organiser la collecte.',
    actions: '<button class="btn btn--terre btn--xl" data-ouvrir="interet" data-titre="Tester le module éleveur">Je veux le tester</button><a class="btn btn--trait btn--xl" href="#/contact">Nous parler</a>',
    journee: [['À la traite', 'Vous annoncez les litres disponibles depuis votre téléphone.'], ['Dans la matinée', 'Le centre de collecte organise sa tournée et vous prévient.'], ['En fin de semaine', 'Vous retrouvez vos livraisons et vos volumes.']],
    atouts: [['drop', 'Annoncer son lait', 'Quelques gestes suffisent pour déclarer un volume.'], ['pin', 'Être trouvé', 'Les collecteurs savent où se trouve le lait.'], ['clock', 'Moins attendre', 'La collecte se planifie à l’avance.'], ['users', 'Être accompagné', 'Des formations sur la qualité, l’hygiène et la gestion des volumes.']],
    temoins: [0, 1], faq: [6, 3, 7]
  },
  transformateurs: {
    ton: 'terre', scene: 'transformer', tel: 'transformateur', nom: 'Laiteries',
    titre: 'Votre laiterie a désormais une vitrine',
    chapo: 'Publiez votre catalogue, entrez dans un réseau de points de vente et pilotez vos ventes.',
    actions: '<a class="btn btn--lait btn--xl" href="#/partenaires">Voir les tarifs</a><button class="btn btn--clair btn--xl" data-ouvrir="interet" data-titre="Devenir partenaire">Devenir partenaire</button>',
    journee: [['Production', 'Vous déclarez ce qui sort de l’atelier et commandez le lait qu’il vous faut.'], ['Vente', 'Les commandes arrivent, boutique par boutique.'], ['Bilan', 'Vos statistiques montrent ce qui part vite et ce qui reste.']],
    atouts: [['store', 'Une boutique en ligne', 'Catalogue, prix et stocks publiés sous votre nom.'], ['truck', 'Un réseau de distribution', 'Des points de vente équipés au froid et une tournée en tricycle.'], ['chart', 'Des tableaux de bord', 'Ventes, tendances, stocks et alertes de rupture.'], ['users', 'Un accompagnement', 'Formation au départ et suivi par l’équipe commerciale.']],
    faq: [4, 5, 6]
  },
  boutiques: {
    ton: 'indigo', scene: 'vendre', tel: 'boutique', nom: 'Boutiques',
    titre: 'Des rayons qui ne restent pas vides',
    chapo: 'Recevez les commandes du quartier et réapprovisionnez avant la rupture.',
    actions: '<button class="btn btn--lait btn--xl" data-ouvrir="interet" data-titre="Ouvrir ma boutique">Ouvrir ma boutique</button><a class="btn btn--clair btn--xl" href="#/partenaires">Voir les tarifs</a>',
    journee: [['Ouverture', 'Vous vérifiez les commandes arrivées pendant la nuit.'], ['Dans la journée', 'Chaque retrait se confirme en un geste.'], ['Fermeture', 'Les stocks sont à jour et les manques sont signalés.']],
    atouts: [['bag', 'De nouveaux clients', 'Votre boutique apparaît à ceux qui cherchent près d’elle.'], ['bell', 'Moins de ruptures', 'Une alerte avant que le rayon soit vide.'], ['snow', 'La chaîne du froid', 'Des produits frais, suivis jusqu’à votre comptoir.'], ['wallet', 'Des paiements simples', 'Mobile money ou espèces, chaque vente est notée.']],
    faq: [6, 4, 5]
  }
};

PX.route('/pour/:role', {
  titre: ({ role }) => 'Pour les ' + (METIERS[role]?.nom.toLowerCase() || 'visiteurs'),
  render: ({ role }) => {
    const m = METIERS[role];
    if (!m) return PX.introuvable.render();
    const autres = Object.entries(METIERS).filter(([k]) => k !== role);
    return `
    <section class="metier-hero metier-hero--${m.ton}"><div class="wrap metier-hero__grille">
      <div><h1>${m.titre}</h1><p class="chapo">${m.chapo}</p><div class="actions">${m.actions}</div></div>
      <div class="metier-hero__image">${A.scene(m.scene)}</div>
    </div></section>

    <section class="journee"><div class="wrap">${titreSection('Une journée avec Proxilait')}
      <ol class="journee__liste">${m.journee.map(([quand, quoi]) => `<li><h3>${quand}</h3><p>${quoi}</p></li>`).join('')}</ol></div></section>

    <section class="atouts"><div class="wrap atouts__grille">
      <div class="atouts__liste">${titreSection('Ce que vous y gagnez')}
        <ul>${m.atouts.map(([c, t, d]) => `<li><span>${i(c)}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join('')}</ul></div>
      <div class="atouts__tel">${PX.telephone(m.tel)}</div>
    </div></section>

    ${m.preuve ? `<section class="preuve"><div class="wrap"><b data-count="${m.preuve[0]}" data-apres=" %">${m.preuve[0]} %</b><div><p>${m.preuve[1]}</p><small>${m.preuve[2]}</small></div></div></section>` : ''}
    ${m.temoins ? `<section class="voix"><div class="wrap">${titreSection('Des éleveurs racontent', 'À propos d’A’mansi, transformateur partenaire.')}<div class="voix__grille voix__grille--2">${m.temoins.map(k => D.testimonials[k]).map(t => `<blockquote class="voix__item"><p>« ${t.q} »</p><footer>${A.avatar(t.icon, t.tone)}<span><b>${t.who}</b>${t.role}</span></footer></blockquote>`).join('')}</div></div></section>` : ''}

    <section class="questions"><div class="wrap questions__grille"><div><h2>Vos questions</h2><a class="btn btn--trait" href="#/faq">Toutes les questions</a></div>${accordeon(m.faq.map(k => D.faq[k]))}</div></section>

    <section class="autres"><div class="wrap"><h2>Vous n’êtes pas concerné ?</h2><div class="autres__liste">${autres.map(([k, o]) => `<a class="autre autre--${o.ton}" href="#/pour/${k}"><div>${A.scene(o.scene)}</div><b>Pour les ${o.nom.toLowerCase()}</b></a>`).join('')}</div></div></section>
    ${suite('#/pour/' + role)}`;
  },
  mount: (main, { role }) => METIERS[role] ? PX.animerTelephones(main) : null
});

/* ============================== Tarifs et simulateur ============================== */
const OFFRES = {
  boutique: { nom: 'Boutique seule', fixe: 25000, parArticle: 0 },
  distribution: { nom: 'Distribution seule', fixe: 100000, parArticle: 25 },
  deux: { nom: 'Les deux', fixe: 125000, parArticle: 25 }
};
const N_MIN = 500, N_MAX = 20000;
const coutUnitaire = (o, n) => (o.fixe + o.parArticle * n) / n;
const nombre = n => Math.round(n).toLocaleString('fr-FR');

const graphe = (o, n, actuel, largeur) => {
  const L = Math.round(Math.max(300, Math.min(760, largeur || 760))), etroit = L < 520;
  const H = etroit ? 270 : 320, g = etroit ? 38 : 64, d = etroit ? 12 : 18, h = 18, b = 44;
  const maxY0 = Math.max(coutUnitaire(o, N_MIN), actuel || 0);
  const pas = [10, 20, 25, 50, 100, 200, 250, 500].find(p => maxY0 / p <= 5) || 1000;
  const maxY = Math.ceil(maxY0 / pas) * pas;
  const x = v => g + (v - N_MIN) / (N_MAX - N_MIN) * (L - g - d), y = v => h + (1 - v / maxY) * (H - h - b);
  const pts = Array.from({ length: 140 }, (_, k) => { const v = N_MIN + (N_MAX - N_MIN) * Math.pow(k / 139, 1.6); return `${x(v).toFixed(1)} ${y(coutUnitaire(o, v)).toFixed(1)}`; });
  const c = coutUnitaire(o, n), aGauche = x(n) > L - 200;
  return `<svg class="graphe" viewBox="0 0 ${L} ${H}" role="img" aria-label="Coût par article selon le nombre d’articles vendus par mois, offre ${o.nom.toLowerCase()} : ${nombre(c)} FCFA pour ${nombre(n)} articles">
    ${Array.from({ length: maxY / pas + 1 }, (_, k) => k * pas).map(v => `<line class="grille" x1="${g}" x2="${L - d}" y1="${y(v)}" y2="${y(v)}"/><text class="axe" x="${g - 10}" y="${y(v) + 4}" text-anchor="end">${nombre(v)}</text>`).join('')}
    ${(etroit ? [500, 10000, 20000] : [500, 5000, 10000, 15000, 20000]).map(v => `<text class="axe" x="${x(v)}" y="${H - 20}" text-anchor="${v === 500 ? 'start' : v === N_MAX ? 'end' : 'middle'}">${nombre(v)}</text>`).join('')}
    <text class="axe" x="${L - d}" y="${H - 3}" text-anchor="end">articles vendus par mois</text>
    ${actuel ? `<line class="repere-actuel" x1="${g}" x2="${L - d}" y1="${y(actuel)}" y2="${y(actuel)}"/><text class="repere-texte" x="${L - d}" y="${y(actuel) - 8}" text-anchor="end">Votre coût actuel : ${nombre(actuel)} F</text>` : ''}
    <polyline class="courbe" points="${pts.join(' ')}"/>
    <line class="curseur-v" x1="${x(n)}" x2="${x(n)}" y1="${h}" y2="${H - b}"/><circle class="point-n" cx="${x(n)}" cy="${y(c)}" r="6"/>
    <text class="etiquette-n" x="${x(n) + (aGauche ? -12 : 12)}" y="${Math.max(h + 12, y(c) - 12)}" text-anchor="${aGauche ? 'end' : 'start'}">${nombre(c)} FCFA${etroit ? '' : ' par article'}</text>
    <g class="survol" hidden><line y1="${h}" y2="${H - b}"/><circle r="5"/></g>
    <rect class="zone" x="${g}" y="${h}" width="${L - g - d}" height="${H - h - b}" fill="transparent" data-g="${g}" data-d="${d}" data-l="${L}" data-maxy="${maxY}" data-h="${h}" data-b="${b}" data-hh="${H}"/>
  </svg>`;
};
const tableau = o => `<table><thead><tr><th>Articles par mois</th><th>Coût mensuel</th><th>Coût par article</th></tr></thead><tbody>${[500, 1000, 2000, 5000, 10000, 20000].map(n => `<tr><td>${nombre(n)}</td><td>${fcfa(o.fixe + o.parArticle * n)}</td><td>${fcfa(Math.round(coutUnitaire(o, n)))}</td></tr>`).join('')}</tbody></table>`;

PX.route('/partenaires', {
  titre: 'Devenir partenaire et tarifs',
  render: () => `
  <section class="tarif-hero"><div class="wrap"><h1>Deux offres, des prix affichés</h1>
    <p class="chapo">Pour les transformateurs de lait et les distributeurs : laiteries, épiceries, supermarchés et relais commerciaux.</p></div></section>

  <section class="wrap offres">
    <article class="offre"><h2>Boutique en ligne</h2><p class="offre__prix"><b>25 000 FCFA</b><span>par mois</span></p>
      <ul class="coches">${['Votre vitrine à votre nom', 'Catalogue, prix et stocks', 'Commandes des clients', 'Tableau de bord des ventes', 'Alertes de rupture'].map(t => `<li>${i('check')}${t}</li>`).join('')}</ul>
      <button class="btn btn--vert btn--large" data-ouvrir="interet" data-titre="Boutique en ligne">Demander ma boutique</button></article>
    <article class="offre offre--forte"><h2>Contrat de distribution</h2><p class="offre__prix"><b>100 000 FCFA</b><span>par mois, puis 25 FCFA par article vendu</span></p>
      <ul class="coches">${['Accès au réseau de points de vente', 'Produits tenus au froid', 'Desserte en tricycle', 'Suivi par un responsable distribution', 'Vous ne payez l’article que s’il est vendu'].map(t => `<li>${i('check')}${t}</li>`).join('')}</ul>
      <button class="btn btn--terre btn--large" data-ouvrir="interet" data-titre="Contrat de distribution">Demander ce contrat</button></article>
  </section>

  <section class="simulateur"><div class="wrap">
    ${titreSection('Combien cela vous coûte', 'Déplacez le curseur : le coût par article baisse quand les ventes montent.')}
    <div class="simu">
      <form class="simu__commandes" onsubmit="return false">
        <fieldset><legend>Offre</legend>${Object.entries(OFFRES).map(([k, o]) => `<label class="pilule"><input type="radio" name="offre" value="${k}" ${k === 'deux' ? 'checked' : ''}><span>${o.nom}</span></label>`).join('')}</fieldset>
        <label>Articles vendus par mois<output data-sortie>3 000</output><input type="range" name="n" min="${N_MIN}" max="${N_MAX}" step="100" value="3000"></label>
        <label>Ce qu’un article vous coûte à distribuer aujourd’hui<small>Facultatif, en FCFA</small><input type="number" name="actuel" min="0" max="2000" inputmode="numeric" placeholder="par exemple 80"></label>
        <dl class="simu__resultat" aria-live="polite"><div><dt>Coût mensuel</dt><dd data-mensuel></dd></div><div><dt>Coût par article</dt><dd data-unitaire></dd></div></dl>
        <p class="simu__verdict" data-verdict></p>
      </form>
      <div class="simu__graphe"><h3>Coût par article selon le volume</h3><div data-graphe></div><p class="bulle" data-bulle hidden></p>
        <details><summary>Voir en tableau</summary><div data-tableau></div></details></div>
    </div>
    <p class="note">Simulation indicative à partir des tarifs publics, hors coût de vos produits.</p>
  </div></section>

  <section class="etapes-partenaire"><div class="wrap">${titreSection('Devenir partenaire')}
    <ol class="journee__liste journee__liste--4">${[['Prise de contact', 'Vous nous présentez votre activité et vos produits.'], ['Visite et formation', 'Notre équipe vous montre l’application, chez vous.'], ['Mise en ligne', 'Catalogue, prix et stocks sont publiés ensemble.'], ['Premières ventes', 'Les commandes arrivent et nous suivons vos résultats.']].map(([t, d]) => `<li><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol></div></section>
  <section class="questions"><div class="wrap questions__grille"><div><h2>Côté vendeurs</h2><a class="btn btn--trait" href="#/contact">Poser une question</a></div>${accordeon(D.faq.filter(f => f.g === 'Vendre'))}</div></section>
  ${suite('#/partenaires')}`,
  mount: main => {
    const form = $('.simu__commandes', main), zoneG = $('[data-graphe]', main), bulle = $('[data-bulle]', main);
    let o, n, actuel;
    const dessiner = () => {
      o = OFFRES[form.offre.value]; n = +form.n.value; actuel = +form.actuel.value || 0;
      const c = coutUnitaire(o, n);
      $('[data-sortie]', main).textContent = nombre(n);
      form.n.style.setProperty('--p', (n - N_MIN) / (N_MAX - N_MIN) * 100 + '%');
      $('[data-mensuel]', main).textContent = fcfa(o.fixe + o.parArticle * n);
      $('[data-unitaire]', main).textContent = fcfa(Math.round(c));
      const v = $('[data-verdict]', main);
      v.className = 'simu__verdict' + (actuel ? (c < actuel ? ' simu__verdict--bon' : ' simu__verdict--moins') : '');
      v.textContent = !actuel ? '' : c < actuel ? `Soit ${fcfa(Math.round((actuel - c) * n))} de moins par mois qu’aujourd’hui.` : `Soit ${fcfa(Math.round((c - actuel) * n))} de plus par mois à ce volume. Le seuil se franchit en vendant davantage.`;
      zoneG.innerHTML = graphe(o, n, actuel, zoneG.clientWidth);
      $('[data-tableau]', main).innerHTML = tableau(o);
      bulle.hidden = true;
    };
    const survol = e => {
      const z = e.target.closest('.zone'); if (!z) return;
      const svg = z.ownerSVGElement, r = svg.getBoundingClientRect(), L = +z.dataset.l, H = +z.dataset.hh, g = +z.dataset.g, d = +z.dataset.d, h = +z.dataset.h, b = +z.dataset.b;
      const px = (e.clientX - r.left) / r.width * L;
      const v = Math.round(Math.min(N_MAX, Math.max(N_MIN, N_MIN + (px - g) / (L - g - d) * (N_MAX - N_MIN))) / 100) * 100;
      const c = coutUnitaire(o, v), x = g + (v - N_MIN) / (N_MAX - N_MIN) * (L - g - d), y = h + (1 - c / +z.dataset.maxy) * (H - h - b);
      const s = $('.survol', svg); s.removeAttribute('hidden');
      $('line', s).setAttribute('x1', x); $('line', s).setAttribute('x2', x);
      $('circle', s).setAttribute('cx', x); $('circle', s).setAttribute('cy', y);
      bulle.hidden = false; bulle.innerHTML = `<b>${fcfa(Math.round(c))}</b> par article<br>${nombre(v)} articles`;
      const pr = bulle.parentElement.getBoundingClientRect();
      bulle.style.left = Math.min(pr.width - 170, Math.max(0, e.clientX - pr.left + 14)) + 'px';
      bulle.style.top = (r.top - pr.top + y / H * r.height - 58) + 'px';
    };
    const sortir = () => { bulle.hidden = true; $('.survol', zoneG)?.setAttribute('hidden', ''); };
    form.addEventListener('input', dessiner);
    zoneG.addEventListener('pointermove', survol); zoneG.addEventListener('pointerleave', sortir);
    addEventListener('resize', dessiner);
    dessiner();
    return () => removeEventListener('resize', dessiner);
  }
});

/* ============================== Impact ============================== */
const ODD = [[1, 'Pas de pauvreté', '#c5192d'], [2, 'Faim « zéro »', '#b8860b'], [5, 'Égalité entre les sexes', '#d6321f'], [8, 'Travail décent et croissance', '#8f1838'], [9, 'Industrie et innovation', '#c2550f'], [12, 'Consommation responsable', '#8a6a1f']];
const barres = (donnees) => `<ul class="barres">${donnees.map(d => `<li><span>${d.label}</span><div><i style="--v:${d.v}%"></i><b>${d.more ? 'plus de ' : ''}${d.v.toLocaleString('fr-FR')} %</b></div></li>`).join('')}</ul>`;

PX.route('/impact', {
  titre: 'Impact', sombre: true,
  render: () => `
  <section class="impact-hero"><div class="wrap impact-hero__grille">
    <div><h1>Ce que change un yaourt d’ici</h1><p class="chapo">Chaque achat de lait local fait travailler un éleveur, une laiterie et une boutique du pays.</p></div>
    <figure data-vu>${A.carte()}<figcaption>Carte schématique du Sud-Ouest, point de départ.</figcaption></figure>
  </div></section>

  <section class="leviers"><div class="wrap">${titreSection('Trois leviers')}
    <div class="leviers__grille">
      <article class="levier levier--1"><span>${i('users')}</span><h3>Des revenus plus sûrs</h3><p>Des débouchés plus réguliers, une meilleure visibilité et des formations pour les petites unités de production.</p></article>
      <article class="levier levier--2"><span>${i('globe')}</span><h3>Moins d’importations</h3><p>Rendre le lait local facile à trouver et à tracer réduit la dépendance aux produits laitiers venus d’ailleurs.</p></article>
      <article class="levier levier--3"><span>${i('leaf')}</span><h3>Moins de gaspillage</h3><p>Stocks suivis, chaîne du froid et tournées mieux préparées : moins d’invendus et de trajets inutiles.</p></article>
    </div></div></section>

  <section class="constat"><div class="wrap">${titreSection('Le point de départ')}
    <dl class="constat__liste">
      <div><dt data-count="15200" data-apres=" t">15 200 t</dt><dd>de lait importées par an en moyenne (équivalent lait, 2007-2017)</dd></div>
      <div><dt data-count="80" data-avant="+ de " data-apres=" %">+ de 80 %</dt><dd>de ces importations sous forme de poudre</dd></div>
      <div><dt data-count="1500" data-avant="≈ ">≈ 1 500</dt><dd>petites unités de production autour de Niamey</dd></div>
      <div><dt data-count="82.4" data-apres=" %">82,4 %</dt><dd>des 244 consommateurs interrogés à Niamey jugent la plateforme utile</dd></div>
    </dl></div></section>

  <section class="enquete"><div class="wrap enquete__grille">
    <div>${titreSection('Ce que demandent les familles', 'Les fonctions attendues d’une application, trois choix possibles. Enquête auprès de 244 consommateurs.')}
      <p class="note">Tous consomment des produits laitiers, et plus de 80 % en achètent en épicerie de quartier. Parmi les personnes intéressées par la plateforme, plus de 83 % souhaitent un programme de fidélité.</p></div>
    <figure class="graphe-barres" data-vu>${barres(D.survey.wishes)}<figcaption>Source : enquête de l’équipe projet.</figcaption></figure>
  </div></section>

  <section class="odd"><div class="wrap">${titreSection('Objectifs de développement durable visés', '')}${aCompleter('Liste à valider')}
    <ul class="odd__liste">${ODD.map(([n, t, c]) => `<li style="--c:${c}"><b>${n}</b><span>${t}</span></li>`).join('')}</ul></div></section>

  <section class="mesures"><div class="wrap">${titreSection('Ce que nous mesurerons', 'Les cibles connues sont indiquées ; les autres seront fixées avec nos partenaires.')}
    <div class="tableau-defile"><table><thead><tr><th>Indicateur</th><th>Repère ou cible</th><th>Échéance</th></tr></thead><tbody>
      <tr><td>Points de vente aménagés</td><td>5</td><td>Lancement, janvier 2027</td></tr>
      <tr><td>Personnes dans l’équipe</td><td>10</td><td>Lancement</td></tr>
      <tr><td>Articles vendus par le réseau</td><td>1 000 000 par an</td><td>2028</td></tr>
      <tr><td>Femmes et jeunes formés</td><td>Plus de 200 personnes formées à ce jour par A’mansi, dont 95 % de femmes</td><td>Suivi annuel</td></tr>
      <tr><td>Litres de lait collectés</td><td>${aCompleter('à définir')}</td><td>Suivi mensuel</td></tr>
      <tr><td>Éleveurs qui livrent par la plateforme</td><td>${aCompleter('à définir')}</td><td>Suivi mensuel</td></tr>
    </tbody></table></div></div></section>
  ${suite('#/impact')}`
});

/* ============================== Soutenir ============================== */
const RISQUES = [
  ['Élevé', 'Les revenus dépendent beaucoup du nombre d’articles vendus', 'Suivre les ventes chaque mois, développer les abonnements de boutique et multiplier les points de vente.'],
  ['Moyen', 'La concurrence de produits importés moins chers', 'Miser sur le local, le frais et le traçable ; promotions, fidélité et mouvement « Consommons local ».'],
  ['Moyen', 'La méfiance envers la commande et le paiement en ligne', 'Phase de test et démonstrations en boutique ; le mobile money est déjà familier ; paiement sur place possible.'],
  ['Moyen', 'Une connexion Internet limitée', 'Commencer par les quartiers bien connectés ; connexion de secours ; relais par WhatsApp et boutiques physiques.'],
  ['Moyen', 'La chaîne du froid et le transport du lait', 'Réfrigérateurs, congélateurs, tricycle de desserte et un responsable distribution dédié.']
];
PX.route('/soutenir', {
  titre: 'Soutenir Proxilait', sombre: true,
  render: () => `
  <section class="soutien-hero"><div class="wrap">
    <h1>Aidez le lait d’ici à prendre sa place</h1>
    <p class="chapo">Bailleurs, institutions et associés : voici où nous en sommes, ce qu’il reste à construire et les risques que nous voyons.</p>
    <div class="actions"><button class="btn btn--terre btn--xl" data-ouvrir="dossier">Demander le dossier complet</button><a class="btn btn--clair btn--xl" href="#/contact">Prendre rendez-vous</a></div>
  </div></section>

  <section class="pourquoi-maintenant"><div class="wrap">${titreSection('Pourquoi maintenant')}
    <div class="trois">
      <div><b>82,4 %</b><h3>La demande est là</h3><p>des 244 consommateurs interrogés à Niamey jugent la plateforme utile.</p></div>
      <div><b>61,7 %</b><h3>Le mobile est le bon canal</h3><p>de connexions mobiles rapportées à la population, contre 23,2 % d’internautes (octobre 2025).</p></div>
      <div><b>15 200 t</b><h3>Le marché à reconquérir</h3><p>Lait importé chaque année en moyenne, à plus de 80 % en poudre.</p></div>
    </div></div></section>

  <section class="acquis"><div class="wrap acquis__grille">
    <div>${titreSection('Ce qui existe déjà')}
      <ul class="coches">${['Une application publiée sur Google Play et l’App Store', 'Une laiterie partenaire avec son catalogue en ligne', 'Des points de vente déjà référencés dans l’application', 'Un réseau de producteurs et de collecteurs autour d’A’mansi', 'Un accompagnement : formations et programmes de la filière'].map(t => `<li>${i('check')}${t}</li>`).join('')}</ul></div>
    <div class="besoins">${titreSection('Ce que votre soutien rend possible')}
      <ul>${[['snow', 'Équiper cinq points de vente', 'Réfrigérateurs vitrés, congélateurs et caisses.'], ['truck', 'Faire rouler le froid', 'Un tricycle de desserte et son chauffeur.'], ['users', 'Recruter dix personnes', 'Technique, distribution, commerce et boutiques.'], ['leaf', 'Former les partenaires', 'Qualité, hygiène, gestion des volumes et usage de l’application.']].map(([c, t, d]) => `<li><span>${i(c)}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join('')}</ul></div>
  </div></section>

  <section class="calendrier"><div class="wrap">${titreSection('Le calendrier')}
    <ol class="frise" data-vu>${D.roadmap.map(r => `<li class="${r.now ? 'ici' : ''}">${r.now ? '<span class="frise__ici">Nous sommes ici</span>' : ''}<time>${r.when}</time><h3>${r.title}</h3><p>${r.text}</p></li>`).join('')}</ol></div></section>

  <section class="risques"><div class="wrap">${titreSection('Les risques, dits franchement', 'Et ce que nous prévoyons pour chacun.')}
    <ul class="risques__liste">${RISQUES.map(([n, r, m]) => `<li><span class="niveau niveau--${n === 'Élevé' ? 'haut' : 'moyen'}">${n}</span><h3>${r}</h3><p>${m}</p></li>`).join('')}</ul>
    <div class="soutien-appel"><h2>Parlons chiffres ensemble</h2><p>Le budget, les projections et le plan de financement sont dans le dossier complet, communiqué sur demande.</p><button class="btn btn--lait btn--xl" data-ouvrir="dossier">Demander le dossier</button></div>
  </div></section>
  ${suite('#/soutenir')}`
});

/* ============================== Développeurs ============================== */
const PILE = [['mobile', 'Flutter', 'Une seule base de code pour Android et iOS.'], ['code', 'NestJS', 'L’API des comptes et des sessions, en TypeScript.'], ['factory', 'Spring Boot', 'Les services métier en Java, derrière une passerelle.'], ['chart', 'Angular', 'Le tableau de bord des partenaires et de l’administration.'], ['globe', 'PostgreSQL, MySQL, Redis, RabbitMQ', 'Les données et les messages entre services.']];
const DEFIS = [['globe', 'Fonctionner avec un réseau faible', 'Mettre en cache, réessayer, et ne jamais perdre une commande.'], ['wallet', 'Encaisser en mobile money', 'Des paiements fiables, rapprochés et sans doublon.'], ['shield', 'Tracer le lait', 'Relier un pot de yaourt à sa collecte du matin.'], ['truck', 'Livrer au frais', 'Organiser des tournées courtes sous 40 degrés.'], ['bell', 'Prévenir au bon moment', 'Notifications et WhatsApp, sans noyer personne.'], ['users', 'Être compris de tous', 'Une interface claire, même pour un premier smartphone.']];
PX.route('/developpeurs', {
  titre: 'Développeurs', sombre: true,
  render: () => `
  <section class="dev-hero"><div class="wrap dev-hero__grille">
    <div><h1>Du code qui finit dans un verre de lait</h1><p class="chapo">Construisez la plateforme d’une filière entière, pour des gens que vous croisez au marché.</p>
      <div class="actions"><button class="btn btn--terre btn--xl" data-ouvrir="candidature">Proposer ma candidature</button><button class="btn btn--clair btn--xl" data-ouvrir="contribution">Donner un coup de main</button></div></div>
    <figure class="dev-hero__archi">${A.archi()}<figcaption>Vue simplifiée de la plateforme</figcaption></figure>
  </div></section>

  <section class="pile"><div class="wrap">${titreSection('La pile technique')}
    <ul class="pile__liste">${PILE.map(([c, t, d]) => `<li><span>${i(c)}</span><h3>${t}</h3><p>${d}</p></li>`).join('')}</ul></div></section>

  <section class="defis"><div class="wrap">${titreSection('Des défis qui valent le détour', 'Des problèmes concrets, à résoudre pour de vraies personnes.')}
    <ul class="defis__liste">${DEFIS.map(([c, t, d]) => `<li>${i(c)}<div><h3>${t}</h3><p>${d}</p></div></li>`).join('')}</ul></div></section>

  <section class="postes"><div class="wrap">${titreSection('Postes techniques')}
    ${D.jobs.filter(j => j.team === 'tech').map(carteposte).join('')}
    <p class="note">Traduire l’application en haoussa et en zarma ou la tester sur votre téléphone : deux contributions à l’étude. <button class="lien lien--bouton" data-ouvrir="contribution">Me signaler</button></p></div></section>
  ${suite('#/developpeurs')}`
});

/* ============================== Équipe ============================== */
function carteposte(j) {
  return `<article class="poste" data-team="${j.team}"><div class="poste__nb">${j.count}<small>poste${j.count > 1 ? 's' : ''}</small></div><div class="poste__texte"><h3>${j.title}</h3><p>${j.text}</p></div><button class="btn btn--trait" data-ouvrir="candidature" data-poste="${esc(j.title)}">Postuler</button></article>`;
}
PX.route('/equipe', {
  titre: 'Rejoindre l’équipe',
  render: () => `
  <section class="equipe-hero"><div class="wrap"><h1>Dix postes pour lancer Proxilait</h1><p class="chapo">Technique ou terrain : l’équipe de démarrage se constitue pour janvier 2027, à Niamey.</p></div></section>
  <section class="wrap postes postes--equipe">
    <div class="chips" role="group" aria-label="Filtrer les postes"><button class="chip" data-filtre="" aria-current="true">Tous</button><button class="chip" data-filtre="tech">Technique</button><button class="chip" data-filtre="terrain">Terrain</button></div>
    ${D.jobs.map(carteposte).join('')}
    <div class="poste poste--libre"><div class="poste__texte"><h3>Votre profil n’est pas dans la liste ?</h3><p>Stage, mission ou coup de main : dites-nous ce que vous savez faire.</p></div><button class="btn btn--vert" data-ouvrir="candidature">Candidature spontanée</button></div>
  </section>
  <section class="culture"><div class="wrap">${titreSection('Travailler chez Proxilait')}
    <div class="trois trois--culture">${[['Au contact du terrain', 'Ici viendra la description des visites aux éleveurs et aux boutiques.'], ['Apprendre en faisant', 'Ici viendra le programme d’accueil et de formation.'], ['Une équipe mixte', 'Ici viendra l’engagement pour l’emploi des femmes et des jeunes.']].map(([t, d]) => `<div><h3>${t}</h3><p>${d}</p>${aCompleter('Texte à remplacer')}</div>`).join('')}</div></div></section>
  ${suite('#/equipe')}`,
  mount: main => {
    const clic = e => {
      const b = e.target.closest('[data-filtre]'); if (!b) return;
      $$('[data-filtre]', main).forEach(x => x === b ? x.setAttribute('aria-current', 'true') : x.removeAttribute('aria-current'));
      $$('[data-team]', main).forEach(p => p.hidden = !!b.dataset.filtre && p.dataset.team !== b.dataset.filtre);
    };
    main.addEventListener('click', clic);
    return () => main.removeEventListener('click', clic);
  }
});

/* ============================== À propos ============================== */
const HISTOIRE = [
  ['2019', 'Naissance d’A’mansi', 'La laiterie et fromagerie commence à transformer le lait collecté auprès des éleveurs.'],
  ['2021', 'L’entreprise se formalise', 'A’mansi passe au statut d’entreprise formelle.'],
  ['2022', 'Lauréate PIMELAN', 'La porteuse du projet est distinguée pour la modernisation de la transformation laitière au Niger.'],
  ['2024', 'Le laboratoire PRISMA', 'Elle rejoint le laboratoire d’innovation du projet PRISMA (Enabel), sur la sécurité sanitaire et les pratiques de la filière.'],
  ['2025', 'GITEX Africa', 'A’mansi met en lumière l’innovation laitière africaine à GITEX Africa.'],
  ['2026', 'Proxilait prend forme', 'Application publiée et formation des acteurs de la filière à Niamey le 21 septembre.'],
  ['2027', 'Lancement à Niamey', 'Proxilait prend son indépendance ; A’mansi en devient un transformateur partenaire.']
];
PX.route('/apropos', {
  titre: 'À propos',
  render: () => `
  <section class="propos-hero"><div class="wrap"><h1>Née d’une laiterie, pensée pour toute la filière</h1>
    <p class="chapo">Proxilait est partie d’une question très concrète chez A’mansi : comment rapprocher le lait local de ceux qui le veulent ?</p></div></section>

  <section class="histoire"><div class="wrap"><ol class="histoire__liste">${HISTOIRE.map(([an, t, d]) => `<li data-vu><time>${an}</time><div><h3>${t}</h3><p>${d}</p></div></li>`).join('')}</ol></div></section>

  <section class="porteuse"><div class="wrap porteuse__carte">
    <div class="porteuse__photo">${A.avatar('users', 'soleil')}<span>Photo à venir</span></div>
    <div><blockquote>Ici viendra un mot de la porteuse du projet sur son ambition pour la filière. ${aCompleter('Citation à recueillir')}</blockquote>
      <p><b>Issoufou Bickou Badjé Ami</b><br>Porteuse du projet, directrice générale d’A’mansi</p></div>
  </div></section>

  <section class="valeurs"><div class="wrap">${titreSection('Ce qui nous guide', 'Quatre valeurs héritées d’A’mansi.')}
    <ul class="valeurs__liste">${[['Équité', 'Que chaque maillon, de l’éleveur à la boutique, y trouve son compte.'], ['Ancrage local', 'Le lait d’ici, des emplois d’ici, des outils adaptés à ici.'], ['Rigueur', 'Une qualité suivie, des comptes clairs, des promesses tenues.'], ['Innovation utile', 'Une technique qui résout un problème réel, pas une démonstration.']].map(([t, d]) => `<li><h3>${t}</h3><p>${d}</p></li>`).join('')}</ul></div></section>

  <section class="amansi"><div class="wrap amansi__carte"><img src="assets/img/banniere-amansi.jpg" alt="Produits de la laiterie A’mansi"><div><h2>A’mansi, partenaire fondateur</h2><p>La laiterie continue de produire et vend désormais dans Proxilait, comme les transformateurs qui la rejoindront.</p>
    <div class="actions"><a class="btn btn--vert" href="#/boutique/amansi">Voir sa boutique</a><a class="btn btn--trait" href="https://a-mainsi.vercel.app/" target="_blank" rel="noopener">Site d’A’mansi</a></div></div></div></section>

  <section class="allies"><div class="wrap"><h2>Ils accompagnent la démarche</h2><ul class="allies__grille">${D.partners.map(p => `<li>${p}</li>`).join('')}</ul></div></section>
  ${suite('#/apropos')}`
});

/* ============================== Actualités ============================== */
PX.route('/actualites', {
  titre: 'Actualités',
  render: () => `
  <section class="page-tete"><div class="wrap"><h1>Actualités</h1><p class="chapo">La vie de la filière, de la formation au salon.</p></div></section>
  <section class="wrap"><div class="actus__grille">${D.news.map(n => `<a class="actu" href="#/actualites/${n.slug}"><div class="actu__image">${A.scene(n.art, 'actu-' + n.slug)}</div><div><span class="etiquette">${n.tag}</span><time>${n.date}</time><h3>${n.title}</h3></div></a>`).join('')}</div>
    <div class="bientot"><h2>La suite arrive</h2><p>Ouverture des premiers points de vente, portraits d’éleveurs, recettes au lait local : ces rubriques attendent leurs articles.</p><form class="lettre lettre--claire" data-proto><label for="actu-mail">Être prévenu par e-mail</label><div><input id="actu-mail" type="email" required placeholder="Votre e-mail"><button class="btn btn--vert">S’inscrire</button></div></form></div></section>
  ${suite('#/actualites')}`
});
PX.route('/actualites/:slug', {
  titre: ({ slug }) => D.news.find(n => n.slug === slug)?.title || 'Article introuvable',
  render: ({ slug }) => {
    const n = D.news.find(x => x.slug === slug);
    if (!n) return PX.introuvable.render();
    const autres = D.news.filter(x => x !== n);
    return `<article class="article wrap"><nav class="fil" aria-label="Fil d’Ariane"><a href="#/actualites">Actualités</a>${i('right')}<span aria-current="page">${n.tag}</span></nav>
      <h1>${n.title}</h1><p class="article__date"><span class="etiquette">${n.tag}</span> ${n.date}</p>
      <div class="article__image">${A.scene(n.art, 'actu-' + n.slug)}</div>
      <p>${aCompleter('Texte de remplissage, à remplacer')}</p>
      <p>Ce premier paragraphe présentera le contexte : qui a organisé l’événement, où il s’est tenu et pour quels participants.</p>
      <h2>Ce qu’il faut retenir</h2>
      <p>Ici viendront les points clés, une ou deux citations recueillies sur place et les prochaines étapes prévues pour la filière.</p>
      <div class="article__autres">${autres.map(a => `<a href="#/actualites/${a.slug}"><time>${a.date}</time><b>${a.title}</b></a>`).join('')}</div></article>
      ${suite('#/actualites')}`;
  }
});

/* ============================== Questions fréquentes ============================== */
PX.route('/faq', {
  titre: 'Questions fréquentes',
  render: () => `
  <section class="page-tete page-tete--vert"><div class="wrap"><h1>Questions fréquentes</h1>
    <label class="faux-champ faux-champ--saisie">${i('search')}<input type="search" id="faq-texte" placeholder="Paiement, tarifs, A’mansi…" aria-label="Chercher dans les questions"></label></div></section>
  <section class="wrap faq-page"></section>${suite('#/faq')}`,
  mount: main => {
    const zone = $('.faq-page', main);
    const dessiner = () => {
      const q = sansAccent($('#faq-texte', main).value.trim());
      const groupes = ['Acheter', 'Vendre', 'À propos'].map(g => [g, D.faq.filter(f => f.g === g && (!q || sansAccent(f.q + ' ' + (f.a || '')).includes(q)))]).filter(x => x[1].length);
      zone.innerHTML = groupes.length ? groupes.map(([g, l]) => `<div class="faq-groupe"><h2>${g}</h2>${accordeon(l)}</div>`).join('')
        : `<div class="vide"><h3>Pas de réponse pour cette recherche</h3><p>Posez-nous la question directement.</p><a class="btn btn--vert" href="#/contact">Nous écrire</a></div>`;
      PX.ui.typographie(zone);
    };
    main.addEventListener('input', dessiner);
    dessiner();
    return () => main.removeEventListener('input', dessiner);
  }
});

/* ============================== Contact ============================== */
PX.route('/contact', {
  titre: 'Contact',
  render: () => `
  <section class="page-tete"><div class="wrap"><h1>Parlons-nous</h1><p class="chapo">Une question, un partenariat, une idée : écrivez ou appelez.</p></div></section>
  <section class="wrap contact">
    <form class="bloc" data-proto>
      <div class="duo"><label>Votre nom<input required autocomplete="name"></label><label>Téléphone ou e-mail<input required></label></div>
      <label>Vous êtes<select><option>Consommateur</option><option>Éleveur</option><option>Transformateur</option><option>Boutique ou distributeur</option><option>Bailleur ou institution</option><option>Développeur</option><option>Autre</option></select></label>
      <label>Votre message<textarea rows="6" required></textarea></label>
      <button class="btn btn--vert btn--xl">Envoyer le message</button>
    </form>
    <div class="coordonnees">
      <a class="coord" href="tel:+22787511111"><span>${i('call')}</span><div><b>+227 87 51 11 11</b><p>Numéro d’A’mansi ${aCompleter('numéro Proxilait à créer')}</p></div></a>
      <div class="coord"><span>${i('mail')}</span><div><b>Adresse e-mail</b><p>${aCompleter('à créer')}</p></div></div>
      <div class="coord"><span>${i('chat')}</span><div><b>WhatsApp</b><p>${aCompleter('numéro à confirmer')}</p></div></div>
      <div class="coord"><span>${i('pin')}</span><div><b>Niamey, Niger</b><p>11770, boulevard Mali Béro (boutique A’mansi)</p></div></div>
    </div>
  </section>
  ${suite('#/contact')}`
});

/* ============================== Rejoindre ============================== */
const PLACES = [
  ['savourer', 'Je veux acheter', 'Installez l’application ou parcourez le marché.', '<a class="btn btn--vert" href="#/marche">Voir le marché</a>'],
  ['elever', 'J’élève des vaches', 'Testez le module éleveur dès sa sortie.', '<button class="btn btn--vert" data-ouvrir="interet" data-titre="Module éleveur">M’inscrire</button>'],
  ['transformer', 'Je transforme du lait', 'Ouvrez votre boutique et votre contrat.', '<a class="btn btn--vert" href="#/partenaires">Voir les offres</a>'],
  ['vendre', 'Je tiens une boutique', 'Recevez les commandes du quartier.', '<button class="btn btn--vert" data-ouvrir="interet" data-titre="Ouvrir ma boutique">Nous écrire</button>'],
  ['collecter', 'Je finance ou j’accompagne', 'Recevez le dossier complet.', '<button class="btn btn--vert" data-ouvrir="dossier">Demander le dossier</button>'],
  [null, 'Je code', 'Rejoignez l’équipe technique.', '<a class="btn btn--vert" href="#/developpeurs">Voir les défis</a>']
];
PX.route('/rejoindre', {
  titre: 'Rejoindre Proxilait',
  render: () => `
  <section class="page-tete page-tete--centre"><div class="wrap"><h1>Trouvez votre place</h1><p class="chapo">Choisissez ce qui vous ressemble, nous vous guidons pour la suite.</p></div></section>
  <section class="wrap places">${PLACES.map(([sc, t, d, a]) => `<article class="place"><div class="place__image ${sc ? '' : 'place__image--code'}">${sc ? A.scene(sc) : A.archi()}</div><h2>${t}</h2><p>${d}</p>${a}</article>`).join('')}</section>
  <section class="wrap magasins"><p>${i('mobile')} L’application est gratuite :</p><a class="btn btn--trait" href="${PLAY}" target="_blank" rel="noopener">Google Play</a><a class="btn btn--trait" href="${APPSTORE}" target="_blank" rel="noopener">App Store</a></section>`
});

/* ============================== Pages légales ============================== */
const LEGAL = {
  confidentialite: ['Politique de confidentialité', ['Données recueillies', 'Ce qu’elles servent à faire', 'Durée de conservation', 'Vos droits et comment les exercer']],
  conditions: ['Conditions d’utilisation', ['Objet du service', 'Compte et commandes', 'Paiements et remboursements', 'Responsabilités']],
  mentions: ['Mentions légales', ['Éditeur du site', 'Hébergement', 'Propriété intellectuelle', 'Contact']]
};
Object.entries(LEGAL).forEach(([cle, [titre, parties]]) => PX.route('/' + cle, {
  titre,
  render: () => `<article class="article wrap"><h1>${titre}</h1><p>${aCompleter('À rédiger avec un juriste avant mise en ligne')}</p>${parties.map(p => `<h2>${p}</h2><p>Ce paragraphe accueillera le texte officiel.</p>`).join('')}</article>`
}));
})();
