/* Téléphone de démonstration : les écrans reprennent l'application, les données sont des exemples. */
(() => {
const PX = window.PX, A = PX.art, { $$, calme } = PX.ui, i = A.icon;

const barre = (titre, extra = '') => `<div class="tel-barre">${i('left')}<b>${titre}</b>${extra || i('bag')}</div>`;
const onglets = actif => `<div class="tel-onglets">${[['store', 'Accueil'], ['pin', 'Boutiques'], ['bag', 'Panier'], ['user', 'Profil']].map(([ic, t], k) => `<span class="${k === actif ? 'on' : ''}">${i(ic)}${t}</span>`).join('')}</div>`;
const mini = (img, nom, prix) => `<div class="tel-mini"><img src="assets/img/${img}.png" alt=""><b>${nom}</b><span>${prix}<em>+</em></span></div>`;
const ligne = (img, nom, detail, droite) => `<div class="tel-ligne">${img ? `<img src="assets/img/${img}.png" alt="">` : ''}<div><b>${nom}</b><small>${detail}</small></div>${droite}</div>`;
const tuile = (ic, t, s, tone = '') => `<div class="tel-tuile ${tone}"><span>${i(ic)}</span><b>${t}</b>${s ? `<small>${s}</small>` : ''}</div>`;

const ECRANS = {
  consommateur: [
    ['Parcourir', `<div class="tel-entete"><span class="tel-rond">${i('user')}</span><div><small>Bienvenue</small><b>Que cherchez-vous ?</b></div>${i('bag')}</div>
      <div class="tel-services">${tuile('bag', 'Marché')}${tuile('pin', 'Points de vente', '', 'terre')}${tuile('clock', 'Commandes')}</div>
      <p class="tel-titre">Produits populaires</p><div class="tel-grille">${mini('yaourt', 'Yaourt nature 50 cl', '750 F')}${mini('kindirmou', 'Kindirmou 500 g', '1 000 F')}${mini('manshanou', 'Manshanou 33 cl', '2 000 F')}${mini('tchoukou', 'Tchoukou 400 g', '3 000 F')}</div>${onglets(0)}`],
    ['Choisir', `${barre('Détails du produit')}<div class="tel-photo"><img src="assets/img/kindirmou.png" alt=""></div>
      <div class="tel-corps"><div class="tel-nom"><b>Kindirmou 500 g</b><span class="tel-prix">1 000 FCFA</span></div><span class="tel-puce">A’mansi Shop</span><div class="tel-duo"><div><small>Catégorie</small><b>Yaourt</b></div><div><small>Disponibilité</small><b class="vert">En stock</b></div></div><p>Lait caillé au lait local.</p></div>
      <div class="tel-pied"><span class="tel-qte">− <b>1</b> +</span><span class="tel-bouton">Ajouter au panier</span></div>`],
    ['Vérifier', `${barre('Mon panier', i('close'))}<div class="tel-corps">${ligne('yaourt', 'Yaourt nature 50 cl', 'Quantité : 2', '<strong>1 500 F</strong>')}${ligne('kindirmou', 'Kindirmou 500 g', 'Quantité : 1', '<strong>1 000 F</strong>')}</div>
      <div class="tel-total"><span>Total</span><b>2 500 FCFA</b></div><div class="tel-pied"><span class="tel-bouton plein">Commander</span></div>`],
    ['Payer', `${barre('Paiement', i('shield'))}<div class="tel-corps"><p class="tel-titre">Choisissez un moyen de paiement</p>
      <div class="tel-choix on"><img src="assets/img/nita.png" alt=""><b>Nita</b>${i('check')}</div><div class="tel-choix"><img src="assets/img/amanata.png" alt=""><b>Amanata</b></div><div class="tel-choix">${i('store')}<b>Au point de vente</b></div></div>
      <div class="tel-pied"><span class="tel-bouton plein">Payer 2 500 FCFA</span></div>`],
    ['Recevoir', `<div class="tel-ok"><span class="tel-coche">${i('check')}</span><b>Commande confirmée</b><small>Livraison à domicile</small>
      <ol class="tel-suivi"><li class="fait">Commande reçue</li><li class="fait">En préparation</li><li class="encours">Le tricycle est en route</li><li>Livrée</li></ol></div>`]
  ],
  transformateur: [
    ['Piloter', `<div class="tel-entete"><span class="tel-rond terre">AT</span><div><b>A’mansi Transformer</b><small>Transformateur</small></div>${i('bell')}</div>
      <div class="tel-services">${tuile('factory', 'Produire', '', 'terre')}${tuile('down', 'Approvisionner')}${tuile('drop', 'Commander du lait')}</div>
      <p class="tel-titre">Mes services</p><div class="tel-grille">${tuile('drop', 'Approvisionnements', 'lait cru en stock')}${tuile('bag', 'Mes produits', 'Tout est à jour')}${tuile('chart', 'Commandes et statistiques', 'Tout est à jour')}${tuile('store', 'Centres de collecte', 'Tout est à jour')}</div>${onglets(0)}`],
    ['S’approvisionner', `${barre('Centres de collecte', i('search'))}<div class="tel-corps">${ligne('', 'Centre de collecte de Kollo', '120 L disponibles', i('call'))}${ligne('', 'Centre de Kona Kaïna', '80 L disponibles', i('call'))}${ligne('', 'Autre centre partenaire', 'Pas de lait pour le moment', i('call'))}</div><div class="tel-pied"><span class="tel-bouton plein">Commander du lait</span></div>`],
    ['Suivre', `${barre('Statistiques', i('chart'))}<div class="tel-corps"><p class="tel-titre">Ventes de la semaine</p><div class="tel-barres">${[42, 58, 35, 70, 64, 88, 52].map((h, k) => `<span style="--h:${h}%"><i></i>${'LMMJVSD'[k]}</span>`).join('')}</div>
      ${ligne('yaourt', 'Yaourt nature', 'Produit le plus vendu', '')}${ligne('manshanou', 'Manshanou', 'En progression', '')}</div>`]
  ],
  boutique: [
    ['Recevoir', `${barre('Commandes reçues', i('bell'))}<div class="tel-corps">${ligne('yaourt', '2 yaourts 50 cl', 'Payé par Nita', '<span class="tel-etat">À préparer</span>')}${ligne('kindirmou', '1 kindirmou 500 g', 'Retrait en boutique', '<span class="tel-etat vert">Prêt</span>')}${ligne('tchoukou', '1 tchoukou 400 g', 'Livraison', '<span class="tel-etat vert">Livré</span>')}</div><div class="tel-pied"><span class="tel-bouton plein">Confirmer la vente</span></div>`],
    ['Réapprovisionner', `${barre('Mes stocks', i('filter'))}<div class="tel-corps">${[['yaourt', 'Yaourt nature', 12, 'bas'], ['kindirmou', 'Kindirmou', 46, ''], ['manshanou', 'Manshanou', 70, ''], ['tchoukou', 'Tchoukou', 58, '']].map(([img, n, v, c]) => ligne(img, n, c ? 'Stock faible' : 'En stock', `<span class="tel-jauge ${c}"><i style="width:${v}%"></i></span>`)).join('')}</div><div class="tel-pied"><span class="tel-bouton plein">Demander un réassort</span></div>`],
    ['Se montrer', `<div class="tel-couv"><img src="assets/img/banniere-amansi.jpg" alt=""></div><div class="tel-corps"><div class="tel-nom"><b>A’MANSI SHOP</b><span class="tel-puce">Certifiée</span></div><p>Le bon goût du lait local</p><div class="tel-duo"><div><small>Produits</small><b>16</b></div><div><small>Horaires</small><b>9 h à 19 h</b></div></div>${ligne('', 'Niamey, boulevard Mali Béro', 'Voir sur la carte', i('pin'))}</div>`]
  ],
  eleveur: [
    ['Déclarer', `${barre('Déclarer mon lait', i('drop'))}<div class="tel-corps"><p class="tel-titre">Lait disponible ce matin</p><div class="tel-volume">− <b>35 L</b> +</div>${ligne('', 'Mon village', 'Région de Tillabéri', i('pin'))}${ligne('', 'Heure de traite', '6 h 30', i('clock'))}</div><div class="tel-pied"><span class="tel-bouton plein">Envoyer à la collecte</span></div>`],
    ['Être collecté', `<div class="tel-ok"><span class="tel-coche">${i('truck')}</span><b>Collecte prévue</b><small>Demain à 7 h, centre de Kollo</small><ol class="tel-suivi"><li class="fait">Lait déclaré : 35 L</li><li class="encours">Tournée planifiée</li><li>Lait réceptionné</li><li>Paiement envoyé</li></ol></div>`]
  ]
};

const telephone = (role = 'consommateur', legende = true) => `<figure class="tel" data-tel="${role}">
  <div class="tel-coque"><div class="tel-encoche"></div>
    <div class="tel-ecrans">${ECRANS[role].map(([, html], k) => `<div class="tel-ecran ${k ? '' : 'actif'}" aria-hidden="${!!k}">${html}</div>`).join('')}</div>
  </div>
  <div class="tel-etapes" role="group" aria-label="Écrans de la démonstration">${ECRANS[role].map(([t], k) => `<button data-etape="${k}" aria-current="${!k}">${t}</button>`).join('')}</div>
  ${legende ? `<figcaption>Démonstration avec des données d’exemple</figcaption>` : ''}
</figure>`;

/* Fait défiler les écrans ; s'arrête au survol, au focus, ou si l'utilisateur préfère moins d'animations. */
const animerTelephones = racine => {
  const arrets = $$('[data-tel]', racine).map(tel => {
    const ecrans = $$('.tel-ecran', tel), boutons = $$('[data-etape]', tel);
    let k = 0, pause = false;
    const aller = n => {
      ecrans[k].classList.remove('actif'); ecrans[k].classList.add('passe'); ecrans[k].setAttribute('aria-hidden', 'true'); boutons[k].setAttribute('aria-current', 'false');
      k = (n + ecrans.length) % ecrans.length;
      ecrans.forEach((e, j) => e.classList.toggle('passe', j < k));
      ecrans[k].classList.add('actif'); ecrans[k].setAttribute('aria-hidden', 'false'); boutons[k].setAttribute('aria-current', 'true');
    };
    boutons.forEach((b, j) => b.addEventListener('click', () => { aller(j); pause = true; }));
    tel.addEventListener('pointerenter', () => pause = true); tel.addEventListener('pointerleave', () => pause = false);
    tel.addEventListener('focusin', () => pause = true); tel.addEventListener('focusout', () => pause = false);
    const minuteur = calme() ? null : setInterval(() => { if (!pause && !document.hidden && !tel.closest('[hidden]')) aller(k + 1); }, 3400);
    return () => clearInterval(minuteur);
  });
  return () => arrets.forEach(f => f());
};

PX.telephone = telephone;
PX.animerTelephones = animerTelephones;
})();
