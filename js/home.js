/* siteBB v4.03 – animations de l'accueil. Aucune requête réseau, aucun cookie, aucun style en ligne (CSSOM uniquement). */
(function () {
  'use strict';
  var root = document.documentElement;
  root.classList.add('js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var vh = function () { return window.innerHeight || root.clientHeight; };
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };

  var top = document.querySelector('.top');
  var bg = document.querySelector('.stage-bg');
  var stage = document.querySelector('.stage');
  var planWrap = document.querySelector('.plan-wrap');
  var plan = document.querySelector('.plan');
  var tl = document.querySelector('.tl2');
  var steps = tl ? Array.prototype.slice.call(tl.querySelectorAll('li')) : [];

  /* plan technique : 5 étapes qui s'ajoutent (tracé, rayons, cotes, coupe, cartouche) */
  var layers = plan && planWrap ? Array.prototype.slice.call(plan.querySelectorAll('[data-l]')) : [];
  var bars = planWrap ? Array.prototype.slice.call(planWrap.querySelectorAll('.bars button')) : [];
  var stepLbl = planWrap ? planWrap.querySelector('.step') : null;
  var stepName = planWrap ? planWrap.querySelector('.step-name') : null;
  var names = ['Tracé', 'Rayons et axes', 'Cotes', 'Coupe A–A', 'Cartouche'];
  var planStep = 1, manual = false;
  function render(n) {
    layers.forEach(function (g, i) { g.classList.toggle('on', i < n); });
    bars.forEach(function (b, i) { b.classList.toggle('on', i < n); b.setAttribute('aria-pressed', i === n - 1 ? 'true' : 'false'); });
    if (stepLbl) stepLbl.textContent = String(n);
    if (stepName) {
      var nt = names[n - 1] || '';
      if (stepName.textContent !== nt) {
        var old = stepName.textContent;
        stepName.textContent = nt;
        if (!reduce && old) {
          var g = document.createElement('span');
          g.className = 'step-ghost'; g.textContent = old;
          g.addEventListener('animationend', function () { g.remove(); });
          stepName.appendChild(g);
          stepName.classList.remove('sw-in'); void stepName.offsetWidth; stepName.classList.add('sw-in');
        }
      }
    }
  }
  /* auto : le plan avance seul (temps, puis défilement) ; manuel : un clic sur une barre choisit l'étape et arrête l'automatique */
  function setStep(n, byUser) {
    if (byUser) manual = true;
    else if (manual || n <= planStep) return;
    planStep = n;
    render(n);
  }
  bars.forEach(function (b, i) { b.addEventListener('click', function () { setStep(i + 1, true); }); });
  if (layers.length) {
    if (reduce) setStep(layers.length);
    else {
      window.setTimeout(function () { setStep(2); }, 1400);
      window.setTimeout(function () { setStep(3); }, 2900);
    }
  }

  var ticking = false;
  function frame() {
    ticking = false;
    var y = window.pageYOffset || root.scrollTop;
    var h = vh();
    if (top) top.classList.toggle('is-solid', y > 24);
    if (bg && !reduce && y < h * 1.2) root.style.setProperty('--py', (y * 0.22).toFixed(1) + 'px');
    if (layers.length) {
      if (y > 70) setStep(4);
      if (y > 200) setStep(5);
      if (!reduce) {
        if (y < h * 1.5) planWrap.style.setProperty('--ly', (y * 0.4).toFixed(1) + 'px');
        planWrap.style.setProperty('--lo', clamp(1 - (y - h * 0.45) / (h * 0.3), 0, 1).toFixed(2));
      }
    }
    if (tl) {
      var r = tl.getBoundingClientRect();
      var line = h * 0.62;
      var p = clamp((line - r.top) / Math.max(r.height - 36, 1), 0, 1);
      tl.style.setProperty('--p', reduce ? '1' : p.toFixed(3));
      steps.forEach(function (li) {
        var d = li.querySelector('.dot').getBoundingClientRect();
        li.classList.toggle('is-on', reduce || d.top + d.height / 2 < line);
      });
    }
  }
  function onScroll() { if (!ticking) { ticking = true; window.requestAnimationFrame(frame); } }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  frame();

  /* apparition au scroll */
  var items = document.querySelectorAll('[data-r]');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    items.forEach(function (n) { io.observe(n); });
  } else {
    items.forEach(function (n) { n.classList.add('is-in'); });
  }

  /* le hero se met en pause quand il n'est plus à l'écran, ou quand l'onglet est caché */
  if (stage && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { root.classList.toggle('stage-off', !es[0].isIntersecting); }).observe(stage);
  }
  document.addEventListener('visibilitychange', function () { root.classList.toggle('tab-off', document.hidden); });

  /* compteurs : la valeur finale est déjà dans le HTML (lisible sans JavaScript) */
  var nf = new Intl.NumberFormat('fr-FR');
  function count(el) {
    var end = parseFloat(el.getAttribute('data-count'));
    var pre = el.getAttribute('data-pre') || '';
    var suf = el.getAttribute('data-suf') || '';
    var t0 = null, dur = 1600;
    function step(t) {
      if (t0 === null) t0 = t;
      var k = clamp((t - t0) / dur, 0, 1);
      var e = 1 - Math.pow(1 - k, 3);
      el.textContent = pre + nf.format(Math.round(end * e)) + suf;
      if (k < 1) window.requestAnimationFrame(step);
    }
    window.requestAnimationFrame(step);
  }
  var counters = document.querySelectorAll('[data-count]');
  if ('IntersectionObserver' in window && !reduce) {
    var co = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { count(e.target); co.unobserve(e.target); } });
    }, { threshold: 0.6 });
    counters.forEach(function (c) { co.observe(c); });
  }

  /* lueur du hero et léger décalage du plan selon le pointeur */
  if (stage && fine && !reduce) {
    var glow = stage.querySelector('.stage-glow');
    var raf = 0, mx = 0, my = 0;
    stage.addEventListener('pointermove', function (e) {
      var b = stage.getBoundingClientRect();
      mx = e.clientX - b.left; my = e.clientY - b.top;
      if (!raf) raf = window.requestAnimationFrame(function () {
        raf = 0;
        glow.style.setProperty('--mx', mx + 'px');
        glow.style.setProperty('--my', my + 'px');
        if (plan) {
          plan.style.setProperty('--px', ((mx / b.width - 0.5) * -14).toFixed(1) + 'px');
          plan.style.setProperty('--pyy', ((my / b.height - 0.5) * -10).toFixed(1) + 'px');
        }
      });
    });
  }

  /* lueur au survol des cartes */
  if (fine && !reduce) {
    document.addEventListener('pointermove', function (e) {
      var c = e.target.closest ? e.target.closest('.glow') : null;
      if (!c) return;
      var b = c.getBoundingClientRect();
      c.style.setProperty('--x', (e.clientX - b.left) + 'px');
      c.style.setProperty('--y', (e.clientY - b.top) + 'px');
    });
  }
})();
