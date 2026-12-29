/* Socle : état, composants partagés, interactions et navigation. */
(() => {
const PX = window.PX;
const D = PX.data, A = PX.art;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calme = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const fcfa = n => n.toLocaleString('fr-FR') + '\u00a0FCFA';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const sansAccent = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

/* ---------- État conservé dans le navigateur ---------- */
const lire = (k, d) => { try { return JSON.parse(localStorage.getItem('px2-' + k)) ?? d; } catch (e) { return d; } };
const ecrire = (k, v) => { try { localStorage.setItem('px2-' + k, JSON.stringify(v)); } catch (e) { /* navigation privée */ } };
const etat = { panier: lire('panier', {}), favoris: lire('favoris', []), alertes: lire('alertes', []), commande: lire('commande', null) };

const produit = id => D.products.find(p => p.id === id);
const boutique = id => D.shops.find(s => s.id === id);
const categorie = id => D.categories.find(c => c.id === id);
const lignes = () => Object.entries(etat.panier).map(([cle, q]) => { const [id, v] = cle.split('|'); const p = produit(id); const va = p && p.variants[+v]; return va && va.p ? { cle, p, va, q, total: va.p * q } : null; }).filter(Boolean);
const totalPanier = () => lignes().reduce((s, l) => s + l.total, 0);
const nbArticles = () => lignes().reduce((s, l) => s + l.q, 0);

/* ---------- Composants ---------- */
const visuel = p => p.img ? `<img src="assets/img/${p.img}.png" alt="${esc(p.name)}" class="photo photo--${p.img}">` : A.emballage(p.art, p.color, p.name);
const prixMin = p => { const l = p.variants.map(v => v.p).filter(Boolean); return l.length ? Math.min(...l) : null; };
const coeur = p => `<button class="coeur" data-fav="${p.id}" aria-pressed="${etat.favoris.includes(p.id)}" aria-label="Ajouter ${esc(p.name)} aux favoris">${A.icon('heart')}</button>`;

const carteProduit = p => {
  const va = p.variants[p.start], c = categorie(p.cat);
  return `<article class="pcard" style="--teinte:${c.tint}">
    <a class="pcard__scene" href="#/produit/${p.id}" tabindex="-1" aria-hidden="true">${visuel(p)}</a>
    ${p.isNew ? '<span class="badge badge--soleil">Nouveau</span>' : p.popular ? '<span class="badge">Populaire</span>' : ''}
    ${coeur(p)}
    <div class="pcard__corps">
      <h3><a href="#/produit/${p.id}">${p.name}</a></h3>
      <p class="pcard__format">${va.f}, vendu par A’mansi</p>
      <div class="pcard__pied">
        ${va.p ? `<strong class="prix">${fcfa(va.p)}</strong><button class="rond rond--terre" data-add="${p.id}|${p.start}" aria-label="Ajouter ${esc(p.name)} au panier">${A.icon('plus')}</button>`
               : `<span class="prix prix--attente">Prix bientôt en ligne</span><button class="rond" data-alerte="${p.id}" aria-label="Me prévenir pour ${esc(p.name)}" aria-pressed="${etat.alertes.includes(p.id)}">${A.icon('bell')}</button>`}
      </div>
    </div>
  </article>`;
};

const ouverture = s => {
  if (!s.hours) return { ouvert: null, texte: 'Horaires à compléter' };
  const parts = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'Africa/Niamey', weekday: 'short', hour: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()).map(x => [x.type, x.value]));
  const jour = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(parts.weekday), h = +parts.hour;
  const ouvert = s.hours.days.includes(jour) && h >= s.hours.from && h < s.hours.to;
  return { ouvert, texte: ouvert ? 'Ouvert maintenant' : 'Fermé pour le moment' };
};
const etatBoutique = s => { const o = ouverture(s); return `<span class="statut ${o.ouvert === true ? 'statut--ouvert' : o.ouvert === false ? 'statut--ferme' : ''}">${o.texte}</span>`; };
const certifie = s => s.certified ? `<span class="certifie">${A.icon('shield')} Certifiée</span>` : '';
const carteBoutique = s => `<a class="bcard" href="#/boutique/${s.id}">
  <div class="bcard__facade">${s.banner ? `<img src="${s.banner}" alt="">` : A.devanture(s.color, s.name, 'boutique-' + s.id)}</div>
  <div class="bcard__corps"><div class="bcard__titre"><h3>${s.name}</h3>${certifie(s)}</div>
    <p>${s.kind}</p><p class="bcard__adresse">${A.icon('pin')} ${s.address}</p>${etatBoutique(s)}</div></a>`;

const accordeon = items => `<div class="faq">${items.map(f => `<details><summary>${f.q}${A.icon('plus', 'faq__signe')}</summary><div class="faq__reponse">${f.a ? `<p>${f.a}</p>` : '<p><span class="a-completer">Réponse à rédiger</span></p>'}</div></details>`).join('')}</div>`;
const aCompleter = (t = 'À compléter') => `<span class="a-completer">${t}</span>`;

/* ---------- Messages courts ---------- */
const toast = (html) => {
  const zone = $('#toasts'), t = document.createElement('div');
  t.className = 'toast'; t.innerHTML = html; zone.append(t);
  setTimeout(() => { t.classList.add('toast--sort'); setTimeout(() => t.remove(), 300); }, 2800);
};

/* ---------- Fenêtres : panier, recherche, formulaire ---------- */
let retourFocus = null;
const ouvrir = el => {
  fermerTout(); retourFocus = document.activeElement;
  el.hidden = false; requestAnimationFrame(() => el.classList.add('est-ouvert'));
  document.body.classList.add('fige');
  (el.querySelector('[autofocus]') || el.querySelector('button, a, input'))?.focus();
};
const fermer = el => {
  if (el.hidden || !el.classList.contains('est-ouvert')) return;
  el.classList.remove('est-ouvert'); document.body.classList.remove('fige');
  setTimeout(() => { if (!el.classList.contains('est-ouvert')) el.hidden = true; }, 320);
  retourFocus?.focus?.();
};
const fermerTout = () => ['#tiroir', '#recherche', '#modale'].forEach(s => fermer($(s)));

const dessinerTiroir = () => {
  const l = lignes();
  $('#tiroir-corps').innerHTML = l.length ? `
    <ul class="panier-liste">${l.map(x => `<li>
      <div class="panier-liste__img" style="--teinte:${categorie(x.p.cat).tint}">${visuel(x.p)}</div>
      <div><a href="#/produit/${x.p.id}">${x.p.name}</a><span>${x.va.f}</span>
        <span class="quantite"><button data-qte="${x.cle}" data-d="-1" aria-label="Retirer un ${esc(x.p.name)}">${A.icon('minus')}</button><b>${x.q}</b><button data-qte="${x.cle}" data-d="1" aria-label="Ajouter un ${esc(x.p.name)}">${A.icon('plus')}</button></span></div>
      <strong>${fcfa(x.total)}</strong></li>`).join('')}</ul>
    <div class="tiroir__pied"><p><span>Total</span><strong>${fcfa(totalPanier())}</strong></p>
      <a class="btn btn--terre btn--large" href="#/commande">Commander</a><a class="btn btn--trait btn--large" href="#/panier">Voir le panier</a></div>`
    : `<div class="vide"><svg viewBox="0 -40 100 100" class="vide__bol" aria-hidden="true">${A.bol(50, 50, 1)}</svg><h3>Votre panier est vide</h3><p>Ajoutez un yaourt, un tchoukou ou du manshanou.</p><a class="btn btn--vert" href="#/produits">Voir les produits</a></div>`;
};

const majCompteurs = () => {
  const n = nbArticles();
  $$('[data-nb-panier]').forEach(e => { e.textContent = n; e.hidden = !n; });
  $$('[data-nb-favoris]').forEach(e => { e.textContent = etat.favoris.length; e.hidden = !etat.favoris.length; });
  dessinerTiroir();
};

const ajouter = (cle, q = 1) => {
  etat.panier[cle] = (etat.panier[cle] || 0) + q;
  if (etat.panier[cle] < 1) delete etat.panier[cle];
  ecrire('panier', etat.panier); majCompteurs();
  document.dispatchEvent(new CustomEvent('px:panier'));
};
const vider = () => { etat.panier = {}; ecrire('panier', etat.panier); majCompteurs(); };

const envol = source => {
  const cible = $('#btn-panier');
  if (!source || !cible || calme()) return;
  const a = source.getBoundingClientRect(), b = cible.getBoundingClientRect(), f = source.cloneNode(true);
  Object.assign(f.style, { position: 'fixed', left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', height: a.height + 'px', zIndex: 200, pointerEvents: 'none', viewTransitionName: 'none' });
  f.removeAttribute('class'); document.body.append(f);
  f.animate([
    { transform: 'translate(0,0) scale(1)', opacity: 1 },
    { transform: `translate(${(b.left - a.left) * 0.5}px, ${Math.min(b.top - a.top, -80) - 40}px) scale(.55) rotate(-12deg)`, opacity: 1, offset: 0.55 },
    { transform: `translate(${b.left + b.width / 2 - a.left - a.width / 2}px, ${b.top + b.height / 2 - a.top - a.height / 2}px) scale(.08) rotate(14deg)`, opacity: 0.4 }
  ], { duration: 750, easing: 'cubic-bezier(.45,.05,.35,1)' }).onfinish = () => { f.remove(); cible.classList.remove('saute'); void cible.offsetWidth; cible.classList.add('saute'); };
};

const formulaire = (titre, champs, bouton) => {
  $('#modale-corps').innerHTML = `<h2 id="modale-titre">${titre}</h2><form data-proto>${champs}<button class="btn btn--vert btn--large">${bouton}</button></form>`;
  ouvrir($('#modale'));
};
const champ = (label, type = 'text', extra = '') => type === 'textarea' ? `<label>${label}<textarea rows="4" ${extra}></textarea></label>` : `<label>${label}<input type="${type}" ${extra}></label>`;

/* ---------- Recherche ---------- */
const PAGES_CHERCHABLES = [
  ['La plateforme', '#/plateforme', 'application fonctionnalites mobile money'], ['Le marché', '#/marche', 'acheter boutique commander'],
  ['Devenir partenaire et tarifs', '#/partenaires', 'prix abonnement distribution simulateur'], ['Impact', '#/impact', 'carte femmes emplois odd'],
  ['Soutenir Proxilait', '#/soutenir', 'bailleur investisseur dossier'], ['Développeurs', '#/developpeurs', 'tech code recrutement flutter'],
  ['Rejoindre l’équipe', '#/equipe', 'emploi poste carriere'], ['À propos', '#/apropos', 'histoire amansi equipe'], ['Actualités', '#/actualites', 'nouvelles formation'],
  ['Questions fréquentes', '#/faq', 'aide paiement compte'], ['Contact', '#/contact', 'telephone message'],
  ['Pour les consommateurs', '#/pour/consommateurs', 'famille acheter'], ['Pour les éleveurs', '#/pour/eleveurs', 'lait vache collecte'],
  ['Pour les transformateurs', '#/pour/transformateurs', 'laiterie fromage yaourt'], ['Pour les boutiques', '#/pour/boutiques', 'epicerie point de vente']
];
let choix = 0;
const chercher = q => {
  const t = sansAccent(q.trim());
  const ok = (...s) => !t || sansAccent(s.join(' ')).includes(t);
  const groupes = [
    ['Produits', D.products.filter(p => ok(p.name, categorie(p.cat).name)).slice(0, t ? 6 : 4).map(p => ({ href: '#/produit/' + p.id, titre: p.name, info: prixMin(p) ? 'dès ' + fcfa(prixMin(p)) : 'Prix bientôt', vis: visuel(p) }))],
    ['Boutiques', D.shops.filter(s => ok(s.name, s.kind, s.address)).map(s => ({ href: '#/boutique/' + s.id, titre: s.name, info: s.address, vis: A.icon('store') }))],
    ['Pages', PAGES_CHERCHABLES.filter(p => ok(p[0], p[2])).slice(0, t ? 7 : 5).map(p => ({ href: p[1], titre: p[0], info: '', vis: A.icon('right') }))]
  ].filter(g => g[1].length);
  choix = 0;
  $('#recherche-resultats').innerHTML = groupes.length ? groupes.map(([nom, l]) => `<section><h3>${nom}</h3><ul>${l.map(r => `<li><a href="${r.href}"><span class="res__vis">${r.vis}</span><span>${r.titre}</span><small>${r.info}</small></a></li>`).join('')}</ul></section>`).join('')
    : `<p class="res__rien">Rien pour « ${esc(q)} ». Essayez « yaourt », « tchoukou » ou « tarifs ».</p>`;
  surligner();
};
const surligner = () => $$('#recherche-resultats a').forEach((a, i) => a.classList.toggle('actif', i === choix));

/* ---------- Effets à l'affichage ---------- */
let observateur;
const animer = racine => {
  observateur?.disconnect();
  observateur = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target; observateur.unobserve(el); el.classList.add('vu');
    if (el.dataset.count !== undefined) {
      const fin = parseFloat(el.dataset.count), dec = (el.dataset.count.split('.')[1] || '').length, debut = performance.now(), duree = calme() ? 0 : 1400;
      const pas = t => { const k = duree ? Math.max(0, Math.min(1, (t - debut) / duree)) : 1; el.textContent = (el.dataset.avant || '') + (fin * (1 - Math.pow(1 - k, 3))).toLocaleString('fr-FR', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + (el.dataset.apres || ''); if (k < 1) requestAnimationFrame(pas); };
      requestAnimationFrame(pas);
    }
  }), { threshold: 0.25 });
  $$('[data-count], [data-vu]', racine).forEach(e => observateur.observe(e));
};

const typographie = racine => {
  const w = document.createTreeWalker(racine, NodeFilter.SHOW_TEXT);
  let n; while ((n = w.nextNode())) {
    if (n.parentElement.closest('script, style, textarea')) continue;
    const t = n.nodeValue.replace(/ ([:;!?»%])/g, '\u00a0$1').replace(/« /g, '«\u00a0').replace(/(\d) (?=\d{3}(\D|$))/g, '$1\u00a0').replace(/(\d) (?=(FCFA|F|g|cl|L|kg|t|h)(\W|$))/g, '$1\u00a0');
    if (t !== n.nodeValue) n.nodeValue = t;
  }
};

/* ---------- Navigation ---------- */
const routes = [];
const route = (motif, def) => routes.push({ parts: motif.split('/').filter(Boolean), def });
const resoudre = hash => {
  const seg = hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  for (const r of routes) {
    if (r.parts.length !== seg.length) continue;
    const params = {};
    if (r.parts.every((p, i) => p.startsWith(':') ? (params[p.slice(1)] = decodeURIComponent(seg[i]), true) : p === seg[i])) return { def: r.def, params };
  }
  return null;
};

let nettoyer = null, premier = true, partage = null;
const rendre = () => {
  const main = $('#contenu'), trouve = resoudre(location.hash) || { def: PX.introuvable, params: {} };
  nettoyer?.(); nettoyer = null;
  const def = trouve.def, params = trouve.params;
  document.body.dataset.entete = def.sombre ? 'sombre' : 'clair';
  main.innerHTML = def.render(params);
  typographie(main);
  const ancre = partage && $(`[data-vt="${partage}"]`, main);
  if (ancre) ancre.style.viewTransitionName = 'produit';
  document.title = (typeof def.titre === 'function' ? def.titre(params) : def.titre) + ' | Proxilait';
  const base = location.hash.split('/').slice(0, 2).join('/');
  $$('.entete [data-lien]').forEach(a => a.getAttribute('href') === location.hash || a.getAttribute('href') === base ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  window.scrollTo({ top: 0, behavior: 'instant' });
  nettoyer = def.mount?.(main, params) || null;
  animer(main); majDefilement();
};
const naviguer = () => {
  fermerTout(); fermerMenus();
  if (premier || !document.startViewTransition || calme()) { rendre(); premier = false; return; }
  const t = document.startViewTransition(rendre);
  t.ready.catch(() => {}); // transition abandonnée (onglet masqué) : la page s'affiche quand même
  t.finished.finally(() => { partage = null; $$('[style*="view-transition-name"]').forEach(e => e.style.viewTransitionName = ''); });
  t.finished.then(() => $('#contenu').focus({ preventScroll: true })).catch(() => {});
};

const fermerMenus = () => {
  $('.entete').classList.remove('menu-ouvert'); document.body.classList.remove('fige-menu');
  $$('.entete [aria-expanded="true"]').forEach(b => b.setAttribute('aria-expanded', 'false'));
};
const majDefilement = () => $('.entete').classList.toggle('est-defile', window.scrollY > 24);

/* ---------- Délégation des événements ---------- */
const demarrer = () => {
  addEventListener('hashchange', naviguer);
  addEventListener('scroll', majDefilement, { passive: true });

  document.addEventListener('click', e => {
    const t = e.target.closest('button, a, [data-fermer]');
    if (!e.target.closest('.sousmenu, [data-sousmenu]')) $$('[data-sousmenu]').forEach(b => b.setAttribute('aria-expanded', 'false'));
    if (!t) return;
    const d = t.dataset;
    if (d.fermer !== undefined) return fermerTout();
    if (d.add) {
      const [id, v] = d.add.split('|'), p = produit(id);
      const q = +($('[data-quantite]')?.textContent || 1);
      const source = t.closest('.pcard, .fiche, .vedette')?.querySelector('.photo, .pcard__scene svg, .fiche__scene svg');
      ajouter(d.add, t.closest('.fiche') ? q : 1); envol(source);
      toast(`${A.icon('check')} <span><b>${p.name}</b> ajouté au panier (${p.variants[+v].f})</span><button data-ouvrir="tiroir">Voir</button>`);
    } else if (d.qte) { ajouter(d.qte, +d.d); }
    else if (d.fav) {
      const i = etat.favoris.indexOf(d.fav);
      i < 0 ? etat.favoris.push(d.fav) : etat.favoris.splice(i, 1);
      ecrire('favoris', etat.favoris); $$(`[data-fav="${d.fav}"]`).forEach(b => b.setAttribute('aria-pressed', i < 0)); majCompteurs();
      document.dispatchEvent(new CustomEvent('px:favoris'));
      toast(`${A.icon('heart')} <span>${i < 0 ? 'Ajouté à vos favoris' : 'Retiré de vos favoris'}</span>`);
    } else if (d.alerte) {
      if (!etat.alertes.includes(d.alerte)) etat.alertes.push(d.alerte);
      ecrire('alertes', etat.alertes); $$(`[data-alerte="${d.alerte}"]`).forEach(b => b.setAttribute('aria-pressed', 'true'));
      toast(`${A.icon('bell')} <span>Nous vous préviendrons quand ${produit(d.alerte).name.toLowerCase()} sera disponible</span>`);
    } else if (d.ouvrir === 'tiroir') { dessinerTiroir(); ouvrir($('#tiroir')); }
    else if (d.ouvrir === 'recherche') { $('#recherche-champ').value = ''; chercher(''); ouvrir($('#recherche')); }
    else if (d.ouvrir === 'dossier') { formulaire('Demander le dossier complet', champ('Nom complet', 'text', 'required') + champ('Organisation', 'text', 'required') + champ('E-mail', 'email', 'required') + champ('Ce qui vous intéresse', 'textarea'), 'Envoyer la demande'); }
    else if (d.ouvrir === 'candidature') { formulaire(d.poste ? 'Candidature : ' + d.poste : 'Candidature spontanée', champ('Nom complet', 'text', 'required') + champ('Téléphone', 'tel', 'required placeholder="+227"') + champ('Lien vers votre travail (GitHub, portfolio)', 'url', 'placeholder="https://"') + champ('Quelques mots', 'textarea'), 'Envoyer ma candidature'); }
    else if (d.ouvrir === 'interet') { formulaire(d.titre || 'Me tenir informé', champ('Nom complet', 'text', 'required') + champ('Téléphone', 'tel', 'required placeholder="+227"') + champ('Village ou quartier') + champ('Votre message', 'textarea'), 'Envoyer'); }
    else if (d.ouvrir === 'contribution') { formulaire('Proposer un coup de main', champ('Nom', 'text', 'required') + champ('E-mail', 'email', 'required') + champ('Ce que vous savez faire', 'textarea'), 'Envoyer'); }
    else if (d.sousmenu !== undefined) { t.setAttribute('aria-expanded', t.getAttribute('aria-expanded') !== 'true'); }
    else if (d.burger !== undefined) { const o = $('.entete').classList.toggle('menu-ouvert'); t.setAttribute('aria-expanded', o); document.body.classList.toggle('fige-menu', o); }
    else if (d.onglet) {
      const zone = t.closest('[data-onglets]');
      $$('[data-onglet]', zone).forEach(b => b.setAttribute('aria-selected', b === t));
      const montrer = () => $$('[data-panneau]', zone).forEach(p => p.hidden = p.dataset.panneau !== d.onglet);
      document.startViewTransition && !calme() ? document.startViewTransition(montrer).ready.catch(() => {}) : montrer();
    } else if (d.defile) { e.preventDefault(); $(d.defile)?.scrollIntoView({ behavior: calme() ? 'auto' : 'smooth', block: 'start' }); }
    else if (d.rail) { const r = $('#' + d.rail); r.scrollBy({ left: +d.sens * r.clientWidth * 0.8, behavior: calme() ? 'auto' : 'smooth' }); }
    else if (t.classList.contains('passer')) { e.preventDefault(); $('#contenu').focus(); }
    else if (t.tagName === 'A') {
      const href = t.getAttribute('href') || '';
      if (href.startsWith('#/produit/')) { partage = href.split('/')[2]; const img = t.closest('.pcard, .vedette')?.querySelector('.photo, .pcard__scene svg'); if (img) img.style.viewTransitionName = 'produit'; }
      if (href === location.hash) { fermerTout(); fermerMenus(); window.scrollTo({ top: 0, behavior: calme() ? 'auto' : 'smooth' }); }
    }
  });

  document.addEventListener('submit', e => {
    const f = e.target.closest('form[data-proto]');
    if (!f) return;
    e.preventDefault();
    f.outerHTML = `<div class="merci" role="status"><span class="merci__coche">${A.icon('check')}</span><h3>Merci !</h3><p>Ceci est un prototype : rien n’a été transmis.</p></div>`;
  });

  document.addEventListener('keydown', e => {
    const saisie = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || '');
    if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !saisie)) { e.preventDefault(); $('#recherche-champ').value = ''; chercher(''); ouvrir($('#recherche')); }
    if (e.key === 'Escape') { fermerTout(); fermerMenus(); }
    if (!$('#recherche').hidden) {
      const l = $$('#recherche-resultats a');
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); choix = (choix + (e.key === 'ArrowDown' ? 1 : -1) + l.length) % (l.length || 1); surligner(); l[choix]?.scrollIntoView({ block: 'nearest' }); }
      if (e.key === 'Enter' && l[choix]) { e.preventDefault(); l[choix].click(); }
    }
    if (e.key === 'Tab') {
      const el = ['#tiroir', '#recherche', '#modale'].map(s => $(s)).find(x => !x.hidden);
      if (!el) return;
      const f = $$('a[href], button:not([disabled]), input, textarea, select', el).filter(x => x.offsetParent);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f.at(-1).focus(); }
      else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0].focus(); }
    }
  });

  $('#recherche-champ').addEventListener('input', e => chercher(e.target.value));
  majCompteurs();
  naviguer();
};

PX.pages = {};
PX.route = route;
PX.demarrer = demarrer;
PX.ui = { $, $$, calme, fcfa, esc, sansAccent, etat, ecrire, produit, boutique, categorie, lignes, totalPanier, nbArticles, visuel, prixMin, coeur, carteProduit, carteBoutique, etatBoutique, certifie, ouverture, accordeon, aCompleter, toast, formulaire, champ, ajouter, vider, envol, animer, typographie, ouvrir, fermerTout };
})();
