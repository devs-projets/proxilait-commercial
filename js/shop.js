/* Le marché : vitrine, catalogue, fiches, boutiques, favoris, panier et commande */
(() => {
const PX = window.PX, D = PX.data, A = PX.art;
const { $, $$, calme, fcfa, esc, sansAccent, etat, ecrire, produit, boutique, categorie, lignes, totalPanier, visuel, carteProduit, carteBoutique, etatBoutique, certifie, aCompleter, accordeon, toast, vider } = PX.ui;
const i = A.icon;

const fil = (...items) => `<nav class="fil" aria-label="Fil d’Ariane">${items.map(([t, h]) => h ? `<a href="${h}">${t}</a>` : `<span aria-current="page">${t}</span>`).join(i('right'))}</nav>`;
const prixAffiche = p => p.variants[p.start].p;
const illuCat = id => ({ yaourt: '<img src="assets/img/yaourt.png" alt="">', lait: '<img src="assets/img/lait-frais.png" alt="">', frais: '<img src="assets/img/frais.png" alt="">', sec: '<img src="assets/img/tchoukou.png" alt="">', beurre: '<img src="assets/img/manshanou.png" alt="">' }[id]);
const PAIEMENTS = [
  { id: 'nita', nom: 'Nita', texte: 'Paiement mobile', logo: '<img src="assets/img/nita.png" alt="">' },
  { id: 'amanata', nom: 'Amanata', texte: 'Paiement mobile', logo: '<img src="assets/img/amanata.png" alt="">' },
  { id: 'place', nom: 'Au point de vente', texte: 'Vous réglez au retrait', logo: `<span class="paie__ico">${i('wallet')}</span>` }
];

/* ---------- Vitrine du marché ---------- */
const tuile = (cls, href, titre, texte, vis) => `<a class="tuile tuile--${cls}" href="${href}"><div class="tuile__texte"><h3>${titre}</h3><p>${texte}</p></div><div class="tuile__vis">${vis}</div></a>`;
PX.route('/marche', {
  titre: 'Le marché',
  render: () => `
  <section class="vitrine"><div class="wrap">
    <div class="vitrine__texte"><h1>Le marché</h1><p>Yaourts, caillé, fromages, tchoukou et beurres de chez nous, vendus par des boutiques de Niamey.</p></div>
    <button class="faux-champ" data-ouvrir="recherche">${i('search')}<span>Que cherchez-vous ?</span><kbd>⌘K</kbd></button>
    <ul class="cats">${D.categories.map(c => `<li><a href="#/produits/${c.id}" style="--teinte:${c.tint}"><span class="cats__illu">${illuCat(c.id)}</span><b>${c.name}</b></a></li>`).join('')}</ul>
  </div></section>

  <section class="wrap mosaique" aria-label="À la une">
    ${tuile('yaourt', '#/produit/yaourt-nature', 'Yaourt nature', '750 FCFA les 50 cl', '<img src="assets/img/yaourt.png" alt="">')}
    ${tuile('beurre', '#/produit/manshanou', 'Manshanou', 'L’or liquide, dès 2 000 FCFA', '<img src="assets/img/manshanou.png" alt="">')}
    ${tuile('sec', '#/produit/tchoukou-epais', 'Tchoukou épais', '3 000 FCFA les 400 g', '<img src="assets/img/tchoukou.png" alt="">')}
    ${tuile('caille', '#/produit/kindirmou', 'Kindirmou', '1 000 FCFA les 500 g', '<img src="assets/img/kindirmou.png" alt="">')}
    ${tuile('neuf', '#/produit/frais-moringa', 'Moringa et sorgho', 'Deux nouveaux fromages frais', A.emballage('pouch', '#4d7c2a', 'Moringa') + A.emballage('pouch', '#9b1d2a', 'Sorgho'))}
  </section>

  <section class="marche-bloc">
    <div class="wrap section-tete"><div><h2>Les plus demandés</h2></div>
      <div class="rail-boutons"><button class="rond" data-rail="rail-marche" data-sens="-1" aria-label="Précédents">${i('left')}</button><button class="rond" data-rail="rail-marche" data-sens="1" aria-label="Suivants">${i('right')}</button></div></div>
    <div class="rail" id="rail-marche">${D.products.filter(p => prixAffiche(p) || p.isNew).concat(D.products.filter(p => !prixAffiche(p) && !p.isNew)).slice(0, 9).map(carteProduit).join('')}</div>
    <div class="wrap centre"><a class="btn btn--vert btn--xl" href="#/produits">Voir tous les produits</a></div>
  </section>

  <section class="wrap marche-bloc"><div class="section-tete"><h2>Les boutiques</h2><a class="lien" href="#/boutiques">Toutes les boutiques</a></div>
    <div class="grille-boutiques">${D.shops.map(carteBoutique).join('')}</div></section>

  <section class="commander"><div class="wrap"><h2>Commander en trois gestes</h2>
    <ol class="gestes">
      <li><span>1</span><h3>Choisissez</h3><p>Parcourez les boutiques, comparez les formats et les prix, remplissez votre panier.</p></li>
      <li><span>2</span><h3>Payez</h3><p>Avec Nita ou Amanata depuis votre téléphone, ou directement au point de vente.</p></li>
      <li><span>3</span><h3>Récupérez</h3><p>Passez en boutique, ou faites-vous livrer quand la boutique le propose.</p></li>
    </ol>
    <div class="paies">${PAIEMENTS.map(p => `<div class="paie">${p.logo}<span><b>${p.nom}</b>${p.texte}</span></div>`).join('')}</div>
  </div></section>

  <section class="wrap"><div class="vendre">
    <div><h2>Vous transformez du lait ?</h2><p>Ouvrez votre boutique en ligne et entrez dans le réseau de distribution.</p></div>
    <div class="actions"><a class="btn btn--terre btn--xl" href="#/pour/transformateurs">Ouvrir ma boutique</a><a class="btn btn--trait btn--xl" href="#/partenaires">Voir les tarifs</a></div>
  </div></section>`
});

/* ---------- Catalogue filtrable ---------- */
const TRIS = {
  populaire: ['Les plus demandés', (a, b) => !!b.popular - !!a.popular || !prixAffiche(a) - !prixAffiche(b)],
  croissant: ['Prix croissant', (a, b) => (prixAffiche(a) ?? 1e9) - (prixAffiche(b) ?? 1e9)],
  decroissant: ['Prix décroissant', (a, b) => (prixAffiche(b) ?? -1) - (prixAffiche(a) ?? -1)],
  nom: ['Nom', (a, b) => a.name.localeCompare(b.name, 'fr')]
};
const catalogue = {
  titre: ({ cat }) => categorie(cat)?.name || 'Tous les produits',
  render: ({ cat }) => `
  <section class="page-tete page-tete--serre"><div class="wrap">${fil(['Le marché', '#/marche'], ['Produits'])}<h1>${categorie(cat)?.name || 'Tous les produits'}</h1></div></section>
  <section class="wrap">
    <div class="filtres">
      <div class="chips" role="group" aria-label="Catégories"><a class="chip" href="#/produits" ${!cat ? 'aria-current="true"' : ''}>Tout</a>${D.categories.map(c => `<a class="chip" href="#/produits/${c.id}" ${cat === c.id ? 'aria-current="true"' : ''}>${c.name}</a>`).join('')}</div>
      <div class="filtres__outils">
        <label class="champ-recherche">${i('search')}<input type="search" id="filtre-texte" placeholder="Filtrer" aria-label="Filtrer les produits"></label>
        <label class="bascule"><input type="checkbox" id="filtre-prix"> Prix affiché</label>
        <select id="filtre-tri" aria-label="Trier">${Object.entries(TRIS).map(([k, [n]]) => `<option value="${k}">${n}</option>`).join('')}</select>
      </div>
    </div>
    <p class="resultats-nb" aria-live="polite"></p>
    <div class="grille-produits"></div>
  </section>`,
  mount: (main, { cat }) => {
    const grille = $('.grille-produits', main), nb = $('.resultats-nb', main);
    const dessiner = () => {
      const q = sansAccent($('#filtre-texte', main).value.trim()), payants = $('#filtre-prix', main).checked, tri = $('#filtre-tri', main).value;
      const liste = D.products.filter(p => (!cat || p.cat === cat) && (!q || sansAccent(p.name + ' ' + p.desc).includes(q)) && (!payants || prixAffiche(p))).sort(TRIS[tri][1]);
      nb.textContent = liste.length + (liste.length > 1 ? ' produits' : ' produit');
      grille.innerHTML = liste.length ? liste.map(carteProduit).join('')
        : `<div class="vide"><h3>Aucun produit ne correspond</h3><p>Essayez un autre mot ou retirez un filtre.</p><button class="btn btn--trait" data-raz>Effacer les filtres</button></div>`;
    };
    main.addEventListener('input', dessiner);
    const raz = e => { if (e.target.closest('[data-raz]')) { $('#filtre-texte', main).value = ''; $('#filtre-prix', main).checked = false; dessiner(); } };
    main.addEventListener('click', raz);
    dessiner();
    return () => { main.removeEventListener('input', dessiner); main.removeEventListener('click', raz); };
  }
};
PX.route('/produits', catalogue);
PX.route('/produits/:cat', catalogue);

/* ---------- Fiche produit ---------- */
const nommer = (p, html) => html.replace(/^<(img|svg) /, `<$1 data-vt="${p.id}" `);
PX.route('/produit/:id', {
  titre: ({ id }) => produit(id)?.name || 'Produit introuvable',
  render: ({ id }) => {
    const p = produit(id);
    if (!p) return PX.introuvable.render();
    const c = categorie(p.cat);
    const proches = [...D.products.filter(x => x.cat === p.cat), ...D.products.filter(x => x.popular && x.cat !== p.cat)].filter(x => x.id !== p.id).slice(0, 4);
    return `<section class="wrap fiche-page">${fil(['Le marché', '#/marche'], [c.name, '#/produits/' + c.id], [p.name])}
    <div class="fiche">
      <div class="fiche__scene" style="--teinte:${c.tint}">${p.isNew ? '<span class="badge badge--soleil">Nouveau</span>' : ''}${nommer(p, visuel(p))}${p.img ? '' : '<small>Illustration, photo à venir</small>'}</div>
      <div class="fiche__infos">
        <h1>${p.name}</h1>
        <p class="fiche__vendeur">Vendu par <a href="#/boutique/amansi">A’mansi Shop</a> ${certifie(boutique('amansi'))}</p>
        <p class="fiche__desc">${p.desc}</p>
        <fieldset class="variantes"><legend>Format</legend>${p.variants.map((v, k) => `<button type="button" data-variante="${k}" aria-pressed="${k === p.start}">${v.f}${v.p ? `<small>${fcfa(v.p)}</small>` : '<small>Bientôt</small>'}</button>`).join('')}</fieldset>
        <div class="fiche__achat"></div>
        <ul class="fiche__garanties"><li>${i('store')} Retrait à la boutique A’mansi</li><li>${i('truck')} Livraison en tricycle à Niamey ${aCompleter('zones à préciser')}</li><li>${i('wallet')} Nita, Amanata ou sur place</li></ul>
      </div>
    </div>
    <div class="fiche__plus">
      <h2>À savoir</h2>
      ${accordeon([
        { q: 'Comment le conserver ?', a: (p.cat === 'sec' ? 'À garder au sec, à l’abri de l’humidité. ' : p.cat === 'beurre' ? 'À garder fermé, à l’abri de la chaleur. ' : 'Produit frais : à garder au réfrigérateur. ') + aCompleter('Durée à préciser par la laiterie') },
        { q: 'Que contient-il ?', a: aCompleter('Ingrédients à fournir par la laiterie') },
        { q: 'D’où vient le lait ?', a: 'La traçabilité du lait, de l’éleveur à la boutique, est prévue dans une prochaine version de l’application.' }
      ])}
    </div></section>
    <section class="marche-bloc"><div class="wrap"><h2>À goûter aussi</h2><div class="grille-produits grille-produits--4">${proches.map(carteProduit).join('')}</div></div></section>`;
  },
  mount: (main, { id }) => {
    const p = produit(id); if (!p) return;
    let v = p.start, q = 1;
    const zone = $('.fiche__achat', main);
    const dessiner = () => {
      const va = p.variants[v];
      zone.innerHTML = va.p
        ? `<p class="fiche__prix"><strong>${fcfa(va.p * q)}</strong><span>${q > 1 ? q + ' × ' + fcfa(va.p) : va.f}</span></p>
           <div class="fiche__boutons"><span class="quantite quantite--grande"><button type="button" data-pas="-1" aria-label="Diminuer la quantité">${i('minus')}</button><b data-quantite>${q}</b><button type="button" data-pas="1" aria-label="Augmenter la quantité">${i('plus')}</button></span>
           <button class="btn btn--terre btn--xl" data-add="${p.id}|${v}">Ajouter au panier</button>${PX.ui.coeur(p)}</div>`
        : `<p class="fiche__prix fiche__prix--attente"><strong>Prix bientôt en ligne</strong><span>${va.f}</span></p>
           <div class="fiche__boutons"><button class="btn btn--vert btn--xl" data-alerte="${p.id}" aria-pressed="${etat.alertes.includes(p.id)}">${i('bell')} Me prévenir</button>${PX.ui.coeur(p)}</div>`;
    };
    const clic = e => {
      const b = e.target.closest('[data-variante], [data-pas]'); if (!b) return;
      if (b.dataset.variante !== undefined) { v = +b.dataset.variante; q = 1; $$('[data-variante]', main).forEach(x => x.setAttribute('aria-pressed', x === b)); }
      else q = Math.min(20, Math.max(1, q + +b.dataset.pas));
      dessiner();
    };
    main.addEventListener('click', clic);
    dessiner();
    return () => main.removeEventListener('click', clic);
  }
});

/* ---------- Boutiques ---------- */
PX.route('/boutiques', {
  titre: 'Les boutiques',
  render: () => `
  <section class="page-tete page-tete--vert"><div class="wrap">${fil(['Le marché', '#/marche'], ['Boutiques'])}<h1>Les boutiques</h1><p class="chapo">Des points de vente du quartier qui publient leur catalogue et leurs stocks.</p></div></section>
  <section class="wrap marche-bloc"><div class="grille-boutiques">${D.shops.map(carteBoutique).join('')}
    <a class="bcard bcard--vide" href="#/pour/boutiques"><span>${i('plus')}</span><h3>Votre boutique ici</h3><p>Rejoignez le réseau et recevez les commandes de votre quartier.</p></a></div></section>`
});

PX.route('/boutique/:id', {
  titre: ({ id }) => boutique(id)?.name || 'Boutique introuvable',
  render: ({ id }) => {
    const s = boutique(id);
    if (!s) return PX.introuvable.render();
    return `<section class="wrap boutique-page">${fil(['Le marché', '#/marche'], ['Boutiques', '#/boutiques'], [s.name])}
      <div class="boutique__couverture">${s.banner ? `<img src="${s.banner}" alt="Étalage de ${s.name}">` : A.devanture(s.color, s.name, 'boutique-' + s.id)}</div>
      <div class="boutique__tete">
        <span class="boutique__logo" style="--c:${s.color}">${s.name.slice(0, 1)}</span>
        <div><h1>${s.name}</h1><p>${s.tagline || s.kind} ${certifie(s)}</p></div>
        <div class="boutique__actions">${etatBoutique(s)}${s.phone ? `<a class="btn btn--vert" href="tel:${s.phone.replace(/\s/g, '')}">${i('call')} Appeler</a>` : ''}</div>
      </div>
      <div data-onglets>
        <div class="onglets" role="tablist"><button role="tab" data-onglet="produits" aria-selected="true">Produits</button><button role="tab" data-onglet="infos" aria-selected="false">Informations</button></div>
        <div data-panneau="produits">${s.catalogue ? `<div class="grille-produits">${D.products.map(carteProduit).join('')}</div>`
          : `<div class="vide"><h3>Catalogue en préparation</h3><p>${s.name} n’a pas encore mis ses produits en ligne. ${aCompleter()}</p><a class="btn btn--vert" href="#/boutique/amansi">Voir une boutique ouverte</a></div>`}</div>
        <div data-panneau="infos" hidden><div class="infos">
          <div><h3>${i('pin')} Adresse</h3><p>${s.address}</p></div>
          <div><h3>${i('clock')} Horaires</h3><p>${s.hoursText || aCompleter('Horaires à compléter')}</p></div>
          <div><h3>${i('call')} Téléphone</h3><p>${s.phone || aCompleter('Numéro à compléter')}</p></div>
          <div><h3>${i('wallet')} Paiement</h3><p>Nita, Amanata ou sur place</p></div>
          ${s.about ? `<div class="infos__large"><h3>${i('store')} La maison</h3><p>${s.about}</p></div>` : ''}
        </div></div>
      </div></section>`;
  }
});

/* ---------- Favoris ---------- */
PX.route('/favoris', {
  titre: 'Mes favoris',
  render: () => `<section class="page-tete page-tete--serre"><div class="wrap">${fil(['Le marché', '#/marche'], ['Favoris'])}<h1>Mes favoris</h1></div></section><section class="wrap favoris"></section>`,
  mount: main => {
    const zone = $('.favoris', main);
    const dessiner = () => {
      const liste = etat.favoris.map(produit).filter(Boolean);
      zone.innerHTML = liste.length ? `<div class="grille-produits">${liste.map(carteProduit).join('')}</div>`
        : `<div class="vide"><svg viewBox="0 -40 100 100" class="vide__bol" aria-hidden="true">${A.bol(50, 50, 1)}</svg><h3>Aucun favori pour l’instant</h3><p>Touchez le cœur d’un produit pour le retrouver ici.</p><a class="btn btn--vert" href="#/produits">Voir les produits</a></div>`;
    };
    document.addEventListener('px:favoris', dessiner);
    dessiner();
    return () => document.removeEventListener('px:favoris', dessiner);
  }
});

/* ---------- Panier ---------- */
const lignePanier = x => `<li>
  <div class="panier-liste__img" style="--teinte:${categorie(x.p.cat).tint}">${visuel(x.p)}</div>
  <div><a href="#/produit/${x.p.id}">${x.p.name}</a><span>${x.va.f}, ${fcfa(x.va.p)} l’unité</span>
    <span class="quantite"><button data-qte="${x.cle}" data-d="-1" aria-label="Retirer un ${esc(x.p.name)}">${i('minus')}</button><b>${x.q}</b><button data-qte="${x.cle}" data-d="1" aria-label="Ajouter un ${esc(x.p.name)}">${i('plus')}</button></span></div>
  <strong>${fcfa(x.total)}</strong></li>`;
const resume = (bouton = '') => `<aside class="resume"><h2>Votre commande</h2>
  <ul>${lignes().map(x => `<li><span>${x.q} × ${x.p.name}, ${x.va.f}</span><b>${fcfa(x.total)}</b></li>`).join('')}</ul>
  <p class="resume__ligne"><span>Livraison</span><span>${aCompleter('tarif à définir')}</span></p>
  <p class="resume__total"><span>Total produits</span><strong>${fcfa(totalPanier())}</strong></p>${bouton}
  <p class="resume__fidelite">${i('gift')}<span>Chaque achat comptera pour le programme de fidélité. ${aCompleter('barème à définir')}</span></p></aside>`;
const panierVide = () => `<div class="vide"><svg viewBox="0 -40 100 100" class="vide__bol" aria-hidden="true">${A.bol(50, 50, 1)}</svg><h3>Votre panier est vide</h3><p>Ajoutez un yaourt, un tchoukou ou du manshanou.</p><a class="btn btn--vert" href="#/produits">Voir les produits</a></div>`;

PX.route('/panier', {
  titre: 'Mon panier',
  render: () => `<section class="page-tete page-tete--serre"><div class="wrap">${fil(['Le marché', '#/marche'], ['Panier'])}<h1>Mon panier</h1></div></section><section class="wrap panier-zone"></section>`,
  mount: main => {
    const zone = $('.panier-zone', main);
    const dessiner = () => {
      zone.innerHTML = lignes().length ? `<div class="deux-colonnes"><ul class="panier-liste panier-liste--page">${lignes().map(lignePanier).join('')}</ul>${resume('<a class="btn btn--terre btn--xl btn--large" href="#/commande">Commander</a>')}</div>` : panierVide();
    };
    document.addEventListener('px:panier', dessiner);
    dessiner();
    return () => document.removeEventListener('px:panier', dessiner);
  }
});

/* ---------- Commande en trois étapes ---------- */
const NOMS_ETAPES = ['Livraison', 'Paiement', 'Confirmation'];
const progression = k => `<ol class="progression">${NOMS_ETAPES.map((n, j) => `<li class="${j < k ? 'fait' : j === k ? 'encours' : ''}" ${j === k ? 'aria-current="step"' : ''}><span>${j < k ? i('check') : j + 1}</span>${n}</li>`).join('')}</ol>`;

PX.route('/commande', {
  titre: 'Commander',
  render: () => `<section class="page-tete page-tete--serre"><div class="wrap">${fil(['Le marché', '#/marche'], ['Panier', '#/panier'], ['Commande'])}<h1>Commander</h1></div></section><section class="wrap commande"></section>`,
  mount: main => {
    const zone = $('.commande', main);
    let etape = lignes().length ? 0 : (etat.commande ? 2 : -1), infos = { mode: 'retrait', boutique: 'amansi', paiement: 'nita' };

    const suivi = () => {
      const c = etat.commande, livraison = c.mode === 'livraison';
      const pas = [['Commande reçue', 'La boutique a votre commande.'], ['En préparation', 'Vos produits sont sortis du froid au dernier moment.'], [livraison ? 'En route' : 'Prête au retrait', livraison ? 'Le tricycle est parti.' : 'Passez à la boutique avec votre numéro de commande.'], [livraison ? 'Livrée' : 'Retirée', 'Bon appétit !']];
      return `<div class="confirmation">
        <div class="confirmation__tete"><span class="merci__coche">${i('check')}</span><h2>Merci ${esc(c.nom.split(' ')[0])}, c’est commandé</h2><p>Commande <b>${c.ref}</b>. Ceci est une démonstration : rien n’a été débité ni transmis.</p></div>
        <div class="deux-colonnes">
          <div class="bloc"><h3>Suivi</h3><ol class="suivi">${pas.map(([t, d], j) => `<li class="${j < c.statut ? 'fait' : j === c.statut ? 'encours' : ''}"><b>${t}</b><span>${d}</span></li>`).join('')}</ol>
            ${c.statut < pas.length - 1 ? '<button class="btn btn--trait" data-suite>Simuler l’étape suivante</button>' : '<a class="btn btn--vert" href="#/marche">Retour au marché</a>'}</div>
          <aside class="resume"><h3>Récapitulatif</h3><ul>${c.lignes.map(l => `<li><span>${l.q} × ${l.nom}</span><b>${fcfa(l.total)}</b></li>`).join('')}</ul>
            <p class="resume__total"><span>Total produits</span><strong>${fcfa(c.total)}</strong></p>
            <p class="resume__ligne"><span>${livraison ? 'Livraison' : 'Retrait'}</span><span>${esc(c.lieu)}</span></p>
            <p class="resume__ligne"><span>Paiement</span><span>${PAIEMENTS.find(p => p.id === c.paiement).nom}</span></p></aside>
        </div></div>`;
    };

    const formulaireLivraison = () => `<form class="bloc" data-etape="0">
      <h2>Où récupérer vos produits ?</h2>
      <div class="choix">
        <label class="choix__item"><input type="radio" name="mode" value="retrait" ${infos.mode === 'retrait' ? 'checked' : ''}><span>${i('store')}<b>Retrait en boutique</b>Vous passez quand c’est prêt</span></label>
        <label class="choix__item"><input type="radio" name="mode" value="livraison" ${infos.mode === 'livraison' ? 'checked' : ''}><span>${i('truck')}<b>Livraison</b>En tricycle, à Niamey</span></label>
      </div>
      <div data-mode="retrait" ${infos.mode !== 'retrait' ? 'hidden' : ''}><label>Boutique<select name="boutique">${D.shops.map(s => `<option value="${s.id}" ${infos.boutique === s.id ? 'selected' : ''}>${s.name}, ${s.address}</option>`).join('')}</select></label></div>
      <div data-mode="livraison" ${infos.mode !== 'livraison' ? 'hidden' : ''} class="duo"><label>Quartier<input name="quartier" value="${esc(infos.quartier || '')}" autocomplete="address-level3"></label><label>Repère ou adresse<input name="adresse" value="${esc(infos.adresse || '')}" autocomplete="street-address"></label></div>
      <div class="duo"><label>Votre nom<input name="nom" required value="${esc(infos.nom || '')}" autocomplete="name"></label><label>Téléphone<input name="tel" type="tel" required minlength="8" placeholder="+227" value="${esc(infos.tel || '')}" autocomplete="tel"></label></div>
      <button class="btn btn--terre btn--xl">Continuer vers le paiement</button></form>`;

    const formulairePaiement = () => `<form class="bloc" data-etape="1">
      <h2>Comment payer ?</h2>
      <div class="choix choix--3">${PAIEMENTS.map(p => `<label class="choix__item"><input type="radio" name="paiement" value="${p.id}" ${infos.paiement === p.id ? 'checked' : ''}><span>${p.logo}<b>${p.nom}</b>${p.texte}</span></label>`).join('')}</div>
      <p class="note">Avec le mobile money, vous validez le paiement sur votre téléphone. Aucun numéro de compte n’est demandé ici.</p>
      <div class="actions"><button class="btn btn--terre btn--xl">Confirmer la commande</button><button type="button" class="btn btn--trait" data-retour>Modifier la livraison</button></div></form>`;

    const dessiner = () => {
      if (etape < 0) return void (zone.innerHTML = panierVide());
      zone.innerHTML = progression(etape) + (etape === 2 ? suivi() : `<div class="deux-colonnes">${etape === 0 ? formulaireLivraison() : formulairePaiement()}${resume()}</div>`);
    };

    const changer = e => { if (e.target.name === 'mode') $$('[data-mode]', zone).forEach(d => d.hidden = d.dataset.mode !== e.target.value); };
    const envoyer = e => {
      const f = e.target.closest('[data-etape]'); if (!f) return;
      e.preventDefault();
      Object.assign(infos, Object.fromEntries(new FormData(f)));
      if (f.dataset.etape === '0') etape = 1;
      else {
        const s = boutique(infos.boutique);
        etat.commande = {
          ref: 'PX-' + String(Date.now()).slice(-6), statut: 1, nom: infos.nom, mode: infos.mode, paiement: infos.paiement, total: totalPanier(),
          lieu: infos.mode === 'livraison' ? [infos.quartier, infos.adresse].filter(Boolean).join(', ') || 'Adresse à confirmer par téléphone' : s.name,
          lignes: lignes().map(l => ({ q: l.q, nom: l.p.name + ', ' + l.va.f, total: l.total }))
        };
        ecrire('commande', etat.commande); etape = 2; vider();
      }
      dessiner();
      zone.scrollIntoView({ behavior: calme() ? 'auto' : 'smooth', block: 'start' });
    };
    const clic = e => {
      if (e.target.closest('[data-retour]')) { etape = 0; dessiner(); }
      if (e.target.closest('[data-suite]')) { etat.commande.statut++; ecrire('commande', etat.commande); dessiner(); }
    };
    const panier = () => { if (etape === 0 || etape === 1) { if (!lignes().length) etape = -1; dessiner(); } };
    zone.addEventListener('change', changer); zone.addEventListener('submit', envoyer); zone.addEventListener('click', clic);
    document.addEventListener('px:panier', panier);
    dessiner();
    return () => document.removeEventListener('px:panier', panier);
  }
});
})();
