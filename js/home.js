/* Page d'accueil */
(() => {
const PX = window.PX, D = PX.data, A = PX.art;
const { $, $$, calme, carteProduit, accordeon, aCompleter } = PX.ui;
const i = A.icon;
const APPSTORE = 'https://apps.apple.com/ne/app/proxilait/id6818253221';
const PLAY = 'https://play.google.com/store/apps/details?id=ne.proxilait.android';
PX.magasins = { APPSTORE, PLAY };

const PUBLICS = [
  { id: 'conso', ico: 'users', nom: 'Consommateur', titre: 'Trouvez le lait local près de chez vous', scene: 'savourer',
    atouts: ['Les prix et les stocks avant de vous déplacer', 'La boutique la plus proche', 'Le paiement par Nita, Amanata ou sur place'], cta: ['Voir les produits', '#/produits'], plus: '#/pour/consommateurs' },
  { id: 'eleveur', ico: 'cow', nom: 'Éleveur', titre: 'Votre lait mérite d’être connu', scene: 'elever',
    atouts: ['Signalez le lait disponible', 'Planifiez la collecte, sans perdre la matinée', 'Des débouchés plus réguliers'], cta: ['Comment ça marche', '#/pour/eleveurs'], plus: '#/pour/eleveurs' },
  { id: 'transfo', ico: 'factory', nom: 'Transformateur', titre: 'Vendez ce que vous produisez', scene: 'transformer',
    atouts: ['Une vitrine et un catalogue à votre nom', 'Le réseau de points de vente de Niamey', 'Des tableaux de bord pour piloter'], cta: ['Voir les tarifs', '#/partenaires'], plus: '#/pour/transformateurs' },
  { id: 'boutique', ico: 'store', nom: 'Boutique', titre: 'Des rayons qui ne restent pas vides', scene: 'vendre',
    atouts: ['Les commandes arrivent dans l’application', 'Une alerte avant la rupture de stock', 'De nouveaux clients du quartier'], cta: ['Ouvrir ma boutique', '#/rejoindre'], plus: '#/pour/boutiques' },
  { id: 'bailleur', ico: 'bank', nom: 'Bailleur', titre: 'Soutenez le lait local', scene: 'collecter',
    atouts: ['Moins de dépendance aux importations', 'Des revenus pour les producteurs et des emplois', 'Une feuille de route suivie étape par étape'], cta: ['Soutenir Proxilait', '#/soutenir'], plus: '#/impact' },
  { id: 'dev', ico: 'code', nom: 'Développeur', titre: 'Construisez l’outil de toute une filière', scene: null,
    atouts: ['Flutter, NestJS, Spring Boot et Angular', 'Des défis concrets : réseau faible, paiement, traçabilité', 'Un résultat visible dans votre quartier'], cta: ['Rejoindre l’équipe', '#/developpeurs'], plus: '#/developpeurs' }
];
PX.PUBLICS = PUBLICS;

const ETAPES = [
  ['elever', 'Élever', 'Chez l’éleveur', 'Le lait est trait au petit matin. L’éleveur fait connaître les volumes disponibles.'],
  ['collecter', 'Collecter', 'Au centre de collecte', 'Les centres rassemblent le lait des villages et organisent les tournées.'],
  ['transformer', 'Transformer', 'À la laiterie', 'Le lait devient yaourt, fromage frais, tchoukou ou beurre clarifié.'],
  ['vendre', 'Vendre', 'En boutique', 'Chaque boutique publie son catalogue et ses stocks. La chaîne du froid protège les produits.'],
  ['savourer', 'Savourer', 'Chez vous', 'Vous commandez, payez par mobile money, puis le tricycle livre ou vous passez en boutique.']
];

const hero = () => `<section class="hero">
  ${A.vue('accueil', 'hero__photo')}
  <div class="hero__decor">${A.paysage()}</div>
  <div class="wrap hero__grille">
    <div class="hero__texte">
      <a class="annonce" href="#/" data-defile="#cap"><span class="point"></span>Lancement à Niamey en janvier 2027</a>
      <h1 class="hero__titre">${['Le lait d’ici,', 'tout près', 'de vous.'].map((l, k) => `<span class="ligne"><span style="--k:${k}">${l}</span></span>`).join(' ')}</h1>
      <p class="hero__chapo">Proxilait relie les éleveurs, les laiteries, les boutiques et les familles du Niger. Trouvez vos produits laitiers locaux, commandez, et payez par mobile money.</p>
      <div class="actions"><a class="btn btn--terre btn--xl" href="#/marche">Explorer le marché</a><a class="btn btn--clair btn--xl" href="#/rejoindre">Rejoindre la filière</a></div>
      <p class="hero__magasins">${i('mobile')} Application gratuite sur <a href="${APPSTORE}" target="_blank" rel="noopener">iPhone</a> et <a href="${PLAY}" target="_blank" rel="noopener">Android</a></p>
    </div>
    <div class="hero__scene">
      ${PX.telephone('consommateur', false)}
      <img class="flotte flotte--yaourt" src="assets/img/yaourt.png" alt="" data-depth="24">
      <img class="flotte flotte--manshanou" src="assets/img/manshanou.png" alt="" data-depth="16">
      <img class="flotte flotte--kindirmou" src="assets/img/kindirmou.png" alt="" data-depth="30">
      <div class="flotte flotte--pastille">${A.pastille()}</div>
    </div>
  </div>
</section>`;

const publics = () => `<section class="publics"><div class="wrap"><div class="publics__carte" data-onglets>
  <div class="publics__onglets" role="tablist" aria-label="Je suis"><p>Je suis</p>${PUBLICS.map((p, k) => `<button role="tab" data-onglet="${p.id}" aria-selected="${!k}">${i(p.ico)}<span>${p.nom}</span></button>`).join('')}</div>
  ${PUBLICS.map((p, k) => `<div class="publics__panneau" role="tabpanel" data-panneau="${p.id}" ${k ? 'hidden' : ''}>
    <div class="publics__texte"><h2>${p.titre}</h2><ul class="coches">${p.atouts.map(a => `<li>${i('check')}${a}</li>`).join('')}</ul>
      <div class="actions"><a class="btn btn--vert" href="${p.cta[1]}">${p.cta[0]}</a>${p.plus !== p.cta[1] ? `<a class="lien" href="${p.plus}">En savoir plus</a>` : ''}</div></div>
    <div class="publics__image ${p.scene ? '' : 'publics__image--code'}">${p.scene ? A.scene(p.scene) : A.archi()}</div>
  </div>`).join('')}
</div></div></section>`;

const route = () => `<section class="route" aria-labelledby="titre-route">
  <div class="route__colle">
    <div class="wrap route__tete"><h2 id="titre-route">La route du lait</h2><p>De la traite à votre table, chaque étape devient visible.</p></div>
    <div class="route__fenetre"><div class="route__piste">
      <svg class="route__ruisseau" viewBox="0 0 5000 100" preserveAspectRatio="none" aria-hidden="true">
        <path class="route__lit" d="M0 60${Array.from({ length: 5 }, (_, k) => `C${k * 1000 + 250} 0 ${k * 1000 + 250} 100 ${k * 1000 + 500} 50S${k * 1000 + 750} 10 ${k * 1000 + 1000} 60`).join('')}" />
        <path class="route__lait" pathLength="1" d="M0 60${Array.from({ length: 5 }, (_, k) => `C${k * 1000 + 250} 0 ${k * 1000 + 250} 100 ${k * 1000 + 500} 50S${k * 1000 + 750} 10 ${k * 1000 + 1000} 60`).join('')}" />
      </svg>
      ${ETAPES.map(([sc, , titre, texte], k) => `<article class="etape"><div class="etape__image">${A.scene(sc)}</div><span class="etape__num" aria-hidden="true">${k + 1}</span><div class="etape__texte"><h3>${titre}</h3><p>${texte}</p></div></article>`).join('')}
    </div></div>
    <div class="wrap route__jauge">${ETAPES.map(([, court], k) => `<button data-station="${k}" aria-current="${!k}"><span></span>${court}</button>`).join('')}</div>
  </div>
</section>`;

const etal = () => `<section class="etal">
  <div class="wrap section-tete"><div><h2>Au marché aujourd’hui</h2><p>Les produits de la filière, avec les prix publiés dans l’application.</p></div>
    <div class="rail-boutons"><button class="rond" data-rail="rail-accueil" data-sens="-1" aria-label="Produits précédents">${i('left')}</button><button class="rond" data-rail="rail-accueil" data-sens="1" aria-label="Produits suivants">${i('right')}</button></div></div>
  <div class="rail" id="rail-accueil">${[...D.products].sort((a, b) => !!b.variants[b.start].p - !!a.variants[a.start].p).slice(0, 10).map(carteProduit).join('')}</div>
  <div class="wrap centre"><a class="btn btn--vert btn--xl" href="#/marche">Voir tout le marché</a></div>
</section>`;

const pourquoi = () => `<section class="pourquoi"><div class="wrap pourquoi__grille">
  <div><h2>Le Niger a le lait. Il manque le lien.</h2><p class="chapo">Près de 15 millions de bovins, et pourtant les rayons se remplissent de lait en poudre importé.</p>
    <dl class="faits">
      <div><dt data-count="15200" data-apres=" t">15 200 t</dt><dd>d’équivalent lait importées chaque année en moyenne<small>Inter-réseaux, données INS 2007-2017</small></dd></div>
      <div><dt data-count="80" data-avant="+ de " data-apres=" %">+ de 80 %</dt><dd>de ces importations sont du lait en poudre<small>Même source</small></dd></div>
      <div><dt data-count="1500" data-avant="≈ ">≈ 1 500</dt><dd>petites unités de production autour de Niamey<small>Étude AIDD, 2016</small></dd></div>
    </dl>
    <a class="btn btn--clair" href="#/impact">Voir notre impact</a></div>
  <figure class="pourquoi__carte" data-vu>${A.carte()}<figcaption>Carte schématique du Sud-Ouest, point de départ de la filière.</figcaption></figure>
</div></section>`;

const reperes = () => `<section class="reperes"><div class="wrap">
  <h2>Une filière déjà en mouvement</h2><p class="chapo">Les repères de la Fromagerie A’mansi, à l’origine de Proxilait.</p>
  <ul class="reperes__liste">${D.figures.map((f, k) => `<li class="repere repere--${k}"><b data-count="${f.n}" ${f.plus ? 'data-avant="+"' : ''}>${f.plus ? '+' : ''}${f.n}</b><span>${f.label}</span></li>`).join('')}</ul>
</div></section>`;

const voix = () => `<section class="voix"><div class="wrap">
  <h2>Ils vivent la filière</h2><p class="chapo">À propos d’A’mansi, transformateur partenaire.</p>
  <div class="voix__grille">
    ${D.testimonials.map((t, k) => `<blockquote class="voix__item voix__item--${k}"><p>« ${t.q} »</p><footer>${A.avatar(t.icon, t.tone)}<span><b>${t.who}</b>${t.role}</span></footer></blockquote>`).join('')}
    <div class="voix__item voix__item--vide"><h3>La prochaine voix, c’est la vôtre</h3><p>Boutique, famille ou collecteur : racontez-nous ce que Proxilait change pour vous.</p><a class="btn btn--trait" href="#/contact">Témoigner</a></div>
  </div>
</div></section>`;

const cap = () => `<section class="cap" id="cap"><div class="wrap">
  <h2>Notre cap</h2><p class="chapo">Du lancement à Niamey à un million d’articles vendus par an.</p>
  <ol class="frise" data-vu>${D.roadmap.map(r => `<li class="${r.now ? 'ici' : ''}">${r.now ? '<span class="frise__ici">Nous sommes ici</span>' : ''}<time>${r.when}</time><h3>${r.title}</h3><p>${r.text}</p></li>`).join('')}</ol>
</div></section>`;

const actus = () => `<section class="actus"><div class="wrap">
  <div class="section-tete"><h2>Actualités</h2><a class="lien" href="#/actualites">Tout voir</a></div>
  <div class="actus__grille">${D.news.map(n => `<a class="actu" href="#/actualites/${n.slug}"><div class="actu__image">${A.scene(n.art, 'actu-' + n.slug)}</div><div><span class="etiquette">${n.tag}</span><time>${n.date}</time><h3>${n.title}</h3></div></a>`).join('')}</div>
</div></section>`;

const partenaires = () => `<section class="allies"><div class="wrap"><h2>Ils accompagnent la démarche</h2></div>
  <div class="defile" aria-label="Partenaires"><ul>${[...D.partners, ...D.partners].map((p, k) => `<li ${k >= D.partners.length ? 'aria-hidden="true"' : ''}>${p}</li>`).join('')}</ul></div>
</section>`;

const questions = () => `<section class="questions"><div class="wrap questions__grille">
  <div><h2>Vos questions</h2><p>Les réponses les plus demandées.</p><a class="btn btn--trait" href="#/faq">Toutes les questions</a></div>
  ${accordeon([D.faq[0], D.faq[1], D.faq[4], D.faq[7]])}
</div></section>`;

PX.appel = () => `<section class="appel"><div class="wrap"><div class="appel__carte">
  <div><h2>Rejoignez la filière</h2><p>Achetez mieux, vendez plus, ou aidez-nous à construire. Choisissez votre place.</p>
    <div class="actions"><a class="btn btn--lait" href="#/rejoindre">Trouver ma place</a><a class="btn btn--clair" href="#/partenaires">Devenir partenaire</a><a class="btn btn--clair" href="#/soutenir">Nous soutenir</a></div></div>
  <div class="appel__qr"><figure><img src="assets/img/qr-android.png" alt="QR code vers Google Play" width="140" height="140"><figcaption><a href="${PLAY}" target="_blank" rel="noopener">Android</a></figcaption></figure>
    <figure><img src="assets/img/qr-ios.png" alt="QR code vers l’App Store" width="140" height="140"><figcaption><a href="${APPSTORE}" target="_blank" rel="noopener">iPhone</a></figcaption></figure>
    <p>Scannez pour installer l’application</p></div>
</div></div></section>`;

/* Parallaxe légère du paysage et des produits, au mouvement de la souris. */
const parallaxe = main => {
  const h = $('.hero', main);
  if (!h || calme() || !matchMedia('(pointer: fine)').matches) return () => {};
  let raf = 0;
  const bouger = e => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
      $$('[data-depth]', h).forEach(el => { const d = +el.dataset.depth; el.style.translate = `${(-x * d).toFixed(1)}px ${(-y * d * 0.35).toFixed(1)}px`; });
    });
  };
  h.addEventListener('pointermove', bouger);
  return () => h.removeEventListener('pointermove', bouger);
};

/* La route du lait : le défilement vertical fait avancer la piste et couler le lait. */
const routeDuLait = main => {
  const s = $('.route', main); if (!s) return () => {};
  const fenetre = $('.route__fenetre', s), piste = $('.route__piste', s), lait = $('.route__lait', s), jauges = $$('[data-station]', s);
  const large = matchMedia('(min-width: 861px)');
  let course = 0, raf = 0;
  const mesurer = () => {
    const fixe = large.matches && !calme();
    s.classList.toggle('route--fixe', fixe);
    if (!fixe) { s.style.height = ''; piste.style.transform = ''; lait.style.strokeDashoffset = 0; return; }
    course = Math.max(0, piste.scrollWidth - fenetre.clientWidth);
    s.style.height = (course + innerHeight) + 'px';
    suivre();
  };
  const suivre = () => {
    if (!s.classList.contains('route--fixe')) return;
    const p = Math.min(1, Math.max(0, -s.getBoundingClientRect().top / (s.offsetHeight - innerHeight || 1)));
    piste.style.transform = `translate3d(${-p * course}px,0,0)`;
    lait.style.strokeDashoffset = 1 - Math.min(1, 0.12 + p * 0.92);
    const k = Math.round(p * (jauges.length - 1));
    jauges.forEach((j, n) => j.setAttribute('aria-current', n === k));
  };
  const defiler = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(suivre); };
  jauges.forEach(j => j.addEventListener('click', () => {
    if (!s.classList.contains('route--fixe')) return $$('.etape', s)[+j.dataset.station].scrollIntoView({ block: 'center' });
    const haut = s.getBoundingClientRect().top + scrollY;
    scrollTo({ top: haut + (+j.dataset.station / (jauges.length - 1)) * (s.offsetHeight - innerHeight), behavior: calme() ? 'auto' : 'smooth' });
  }));
  addEventListener('scroll', defiler, { passive: true }); addEventListener('resize', mesurer);
  mesurer(); document.fonts?.ready.then(mesurer);
  return () => { removeEventListener('scroll', defiler); removeEventListener('resize', mesurer); };
};

PX.route('/', {
  titre: 'Le lait d’ici, tout près de vous', sombre: true,
  render: () => hero() + publics() + route() + etal() + pourquoi() + reperes() + voix() + cap() + actus() + partenaires() + questions() + PX.appel(),
  mount: main => {
    const f = [PX.animerTelephones(main), parallaxe(main), routeDuLait(main)];
    const svg = $('.paysage', main);
    if (calme()) svg?.pauseAnimations?.();
    return () => f.forEach(x => x());
  }
});
})();
