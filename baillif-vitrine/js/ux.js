/* Surcouche UX : s'ajoute à main.js sans le modifier */
(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };

  // 2. Cartes dépliables
  $$('.expand').forEach(function (b) {
    b.addEventListener('click', function () {
      var open = b.getAttribute('aria-expanded') !== 'true';
      b.setAttribute('aria-expanded', String(open));
      b.closest('.card').classList.toggle('open', open);
    });
  });

  // 3 et 7. Icônes au défilement, bouton flottant après le bandeau
  function watch(el, fn) {
    if (el && 'IntersectionObserver' in window) new IntersectionObserver(function (e) { fn(e[0].isIntersecting); }).observe(el);
    else fn(true);
  }
  var tiles = $('.tiles'), fab = $('.fab');
  watch(tiles, function (v) { if (v) tiles.classList.add('in'); });
  watch($('.hero'), function (v) { if (fab) fab.classList.toggle('show', !v); });

  // 4. Rebond en bout de liste (mobile)
  var strip = $('.cards-scroll'), x0 = 0, pull = false;
  if (strip) {
    strip.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; pull = false; strip.classList.remove('release'); }, { passive: true });
    strip.addEventListener('touchmove', function (e) {
      var dx = e.touches[0].clientX - x0;
      var edge = (strip.scrollLeft <= 0 && dx > 0) || (strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 1 && dx < 0);
      if (edge) { pull = true; strip.style.setProperty('--pull', dx * 0.35 + 'px'); }
    }, { passive: true });
    strip.addEventListener('touchend', function () {
      if (pull) { pull = false; strip.classList.add('release'); strip.style.setProperty('--pull', '0px'); }
    });
  }

  // 6. Fenêtre « Faire une démarche »
  var dlg = $('#demarches-dialog');
  if (dlg && dlg.showModal) {
    $$('[data-dialog]').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); dlg.showModal(); }); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  }

  // 9. Recherche instantanée (4 résultats maximum)
  var q = $('#q'), out = $('#search-results');
  if (q && out) {
    var items = $$('.tiles a, .card h3').map(function (el) {
      var s = el.closest('section');
      return { t: el.textContent.replace(/\s+/g, ' ').trim(), h: el.getAttribute('href') || '#' + s.getAttribute('aria-labelledby') };
    });
    var norm = function (s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); };
    q.addEventListener('input', function () {
      var v = norm(q.value.trim());
      out.textContent = '';
      out.hidden = !v;
      if (!v) return;
      var hits = items.filter(function (i) { return norm(i.t).indexOf(v) > -1; }).slice(0, 4);
      if (!hits.length) { out.appendChild(document.createElement('p')).textContent = 'Aucun résultat.'; return; }
      hits.forEach(function (i) {
        var a = out.appendChild(document.createElement('a'));
        a.href = i.h; a.textContent = i.t;
      });
    });
    document.addEventListener('click', function (e) { if (!e.target.closest('.search-item')) out.hidden = true; });
  }
})();
