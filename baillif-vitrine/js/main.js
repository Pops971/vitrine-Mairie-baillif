/* Menu responsive accessible : burger + sous-menu, sans dépendance */
(function () {
  'use strict';

  var burger = document.querySelector('.burger');
  var nav = document.getElementById('menu');
  var subToggle = document.querySelector('.sub-toggle');
  var sub = document.getElementById('sub-demarches');
  if (!burger || !nav) return;

  function setBurger(open) {
    burger.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  }

  function setSub(open) {
    if (!subToggle || !sub) return;
    subToggle.setAttribute('aria-expanded', String(open));
    sub.classList.toggle('is-open', open);
  }

  burger.addEventListener('click', function () {
    setBurger(burger.getAttribute('aria-expanded') !== 'true');
  });

  if (subToggle) {
    subToggle.addEventListener('click', function () {
      setSub(subToggle.getAttribute('aria-expanded') !== 'true');
    });
  }

  // Échap : ferme le sous-menu puis le menu, et rend le focus au bouton concerné
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (subToggle && subToggle.getAttribute('aria-expanded') === 'true') {
      setSub(false);
      subToggle.focus();
    } else if (burger.getAttribute('aria-expanded') === 'true') {
      setBurger(false);
      burger.focus();
    }
  });

  // Clic en dehors : ferme le sous-menu
  document.addEventListener('click', function (e) {
    if (subToggle && !subToggle.parentElement.contains(e.target)) setSub(false);
  });

  // Passage en grand écran : on remet tout à zéro
  var desktop = window.matchMedia('(min-width: 62em)');
  desktop.addEventListener('change', function () {
    setBurger(false);
    setSub(false);
  });
})();
