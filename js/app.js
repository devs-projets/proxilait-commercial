/* Démarrage */
(() => {
const PX = window.PX, A = PX.art;
PX.introuvable = {
  titre: 'Page introuvable',
  render: () => `<section class="perdu"><div class="wrap"><svg viewBox="0 0 320 170" aria-hidden="true">${A.acacia(250, 160, 1.1)}${A.zebu(120, 162, 1.25)}</svg>
    <h1>Ce zébu s’est égaré</h1><p class="chapo">La page demandée n’existe pas ou a changé d’adresse.</p>
    <div class="actions"><a class="btn btn--vert" href="#/">Revenir à l’accueil</a><a class="btn btn--trait" href="#/marche">Aller au marché</a></div></div></section>`
};
document.querySelectorAll('[data-icone]').forEach(e => e.insertAdjacentHTML('afterbegin', A.icon(e.dataset.icone)));
PX.demarrer();
})();
