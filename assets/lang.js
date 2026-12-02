/* Taalkeuze NL/EN voor de juridische pagina's; bewaart de keuze in localStorage (ww-lang) */
(function () {
  var KEY = 'ww-lang', d = document;
  function lees() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function zet(l) {
    d.body.dataset.lang = l; d.documentElement.lang = l;
    d.querySelectorAll('.langswitch button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.set === l); });
    try { localStorage.setItem(KEY, l); } catch (e) {}
  }
  function init() {
    d.querySelectorAll('.langswitch button').forEach(function (b) { b.addEventListener('click', function () { zet(b.dataset.set); }); });
    var q = /[?&]lang=(nl|en)/.exec(location.search);
    zet(q ? q[1] : (lees() === 'en' ? 'en' : 'nl'));
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', init); else init();
})();
