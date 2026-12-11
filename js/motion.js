/* siteBB v4.10 – trait de navigation partagé + impulsion de réussite. Aucun réseau, aucun style en ligne (CSSOM uniquement). */
(function () {
  'use strict';
  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* impulsion de réussite sur « M’écrire » */
  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('[data-mail]') : null;
    if (!t || reduce) return;
    t.classList.remove('m-pulse'); void t.offsetWidth; t.classList.add('m-pulse');
    window.setTimeout(function () { t.classList.remove('m-pulse'); }, 650);
  });

  var nav = document.querySelector('header nav');
  if (!nav || !nav.animate) return;
  var links = Array.prototype.slice.call(nav.querySelectorAll('a'));
  var cur = nav.querySelector('a[aria-current]');
  var ind = document.createElement('span');
  ind.className = 'nav-ind'; ind.setAttribute('aria-hidden', 'true');
  nav.appendChild(ind); root.classList.add('m-js');

  var KEY = 'bb-nav-ind', pos = null, target = null;
  function box(a) { return { x: a.offsetLeft, y: a.offsetTop + a.offsetHeight - 2, w: a.offsetWidth }; }
  function tf(x, y, s) { return 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) scaleX(' + (s / 100).toFixed(4) + ')'; }

  /* trajet en arc (3 px), étiré de 12 % au milieu, ease in-out, 240 ms */
  function go(a, animate) {
    var b = box(a), to = tf(b.x, b.y, b.w);
    target = a; ind.classList.add('on');
    if (animate && !reduce && pos && (pos.x !== b.x || pos.w !== b.w)) {
      var mw = Math.max(pos.w, b.w) * 1.12;
      var mc = ((pos.x + pos.w / 2) + (b.x + b.w / 2)) / 2;
      ind.animate([
        { transform: tf(pos.x, pos.y, pos.w) },
        { transform: tf(mc - mw / 2, (pos.y + b.y) / 2 - 3, mw), offset: 0.5 },
        { transform: to }
      ], { duration: 240, easing: 'cubic-bezier(.65,0,.35,1)' });
    }
    ind.style.transform = to;
    pos = b;
  }
  function rest() { if (cur) go(cur, true); else { target = null; ind.classList.remove('on'); } }

  var saved = null;
  try { saved = JSON.parse(sessionStorage.getItem(KEY) || 'null'); } catch (e) {}
  if (cur) {
    if (saved && isFinite(saved.x) && isFinite(saved.y) && isFinite(saved.w) && saved.w > 0 && saved.w < 2000) { pos = saved; ind.style.transform = tf(saved.x, saved.y, saved.w); ind.classList.add('on'); }
    go(cur, true);
  }
  links.forEach(function (a) {
    a.addEventListener('pointerenter', function () { go(a, true); });
    a.addEventListener('focus', function () { go(a, true); });
  });
  nav.addEventListener('pointerleave', rest);
  nav.addEventListener('focusout', function (e) { if (!nav.contains(e.relatedTarget)) rest(); });

  function resync() { if (target) { pos = box(target); ind.style.transform = tf(pos.x, pos.y, pos.w); } }
  window.addEventListener('resize', resync);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(resync);
  window.addEventListener('pagehide', function () {
    try { if (pos) sessionStorage.setItem(KEY, JSON.stringify(pos)); } catch (e) {}
  });
})();
