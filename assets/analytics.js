/* willemsworks.nl: cookiekeuze, Google Analytics (alleen na akkoord) en Cloudflare Web Analytics (zonder cookies) */
(function () {
  var GA_ID = 'G-GW4HXKVVTL';
  var CF_TOKEN = '67ecd206944148bd8ebee4c28f479e09'; // Cloudflare Web Analytics
  var KEY = 'ww-cookiekeuze', JAAR = 365 * 864e5;
  if (!/(^|\.)willemsworks\.nl$/.test(location.hostname)) return;

  var TXT = {
    nl: { kop: 'Mag ik meten wat je leest?', tekst: 'Google Analytics plaatst dan cookies.', meer: 'Meer weten', nee: 'Weigeren', ja: 'Accepteren', inst: 'Cookie-instellingen' },
    en: { kop: 'May I measure what you read?', tekst: 'Google Analytics then places cookies.', meer: 'Learn more', nee: 'Decline', ja: 'Accept', inst: 'Cookie settings' }
  };
  function taal() { try { return localStorage.getItem('ww-lang') === 'en' ? 'en' : 'nl'; } catch (e) { return 'nl'; } }
  function lees() {
    try { var v = JSON.parse(localStorage.getItem(KEY)); return v && Date.now() - v.t < JAAR ? v.k : null; }
    catch (e) { return null; }
  }
  function bewaar(k) { try { localStorage.setItem(KEY, JSON.stringify({ k: k, t: Date.now() })); } catch (e) {} }
  function script(src, attrs) {
    var s = document.createElement('script'); s.src = src; s.async = true;
    for (var a in attrs || {}) s.setAttribute(a, attrs[a]);
    document.head.appendChild(s);
  }
  var gaAan = false;
  function startGA() {
    window['ga-disable-' + GA_ID] = false;
    if (gaAan) return; gaAan = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', GA_ID, { cookie_expires: 420 * 86400, cookie_update: false,
      allow_google_signals: false, allow_ad_personalization_signals: false });
    script('https://www.googletagmanager.com/gtag/js?id=' + GA_ID);
  }
  function stopGA() {
    window['ga-disable-' + GA_ID] = true;
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (n.indexOf('_ga') !== 0) return;
      ['', '; domain=.willemsworks.nl', '; domain=' + location.hostname].forEach(function (d) {
        document.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d;
      });
    });
  }
  function melding() {
    if (document.getElementById('ww-cookie')) return;
    var b = document.createElement('div'), t = TXT[taal()];
    b.id = 'ww-cookie'; b.setAttribute('role', 'dialog'); b.setAttribute('aria-labelledby', 'ww-cookie-kop');
    b.innerHTML = '<p><strong id="ww-cookie-kop">' + t.kop + '</strong><br>' + t.tekst + ' <a href="/privacy.html">' + t.meer + '</a></p>' +
      '<div><button type="button" data-k="nee">' + t.nee + '</button><button type="button" data-k="ja">' + t.ja + '</button></div>';
    b.addEventListener('click', function (e) {
      var k = e.target.getAttribute('data-k'); if (!k) return;
      bewaar(k); if (k === 'ja') startGA(); else stopGA(); b.remove();
    });
    document.body.appendChild(b);
  }
  function links() {
    var doel = document.querySelector('.footer .social') || document.querySelector('.doc-footer') || document.querySelector('footer') || document.body;
    var w = document.createElement('span'); w.className = 'ww-privacy';
    w.innerHTML = '<a href="/privacy.html">Privacy</a><button type="button">' + TXT[taal()].inst + '</button>';
    w.querySelector('button').addEventListener('click', melding);
    doel.appendChild(w);
  }
  function stijl() {
    var s = document.createElement('style');
    s.textContent = '#ww-cookie{position:fixed;z-index:1000;left:50%;transform:translateX(-50%);bottom:16px;max-width:520px;width:calc(100% - 32px);box-sizing:border-box;background:#fff;color:#3a2e59;border:1px solid #d9d6ea;border-radius:16px;padding:18px 20px;box-shadow:0 12px 40px rgba(58,46,89,.18);font:15px/1.45 "BDO Grotesk",sans-serif;text-align:center}' +
      '#ww-cookie p{margin:0 0 14px;color:inherit;font-size:15px}#ww-cookie a{color:inherit;text-decoration:underline}#ww-cookie div{display:flex;gap:10px}' +
      '#ww-cookie button{flex:1;font:inherit;cursor:pointer;padding:9px 12px;border-radius:99px;border:1px solid #3a2e59;background:#fff;color:#3a2e59}#ww-cookie button:hover,#ww-cookie button:focus-visible{background:#c4ff48}' +
      '.ww-privacy{display:inline-flex;flex-wrap:wrap;gap:20px;align-items:center;justify-content:center}.doc-footer .ww-privacy{display:flex;margin-top:12px}' +
      '.ww-privacy a,.ww-privacy button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer;text-decoration:underline}';
    document.head.appendChild(s);
  }

  stijl(); links();
  var keuze = lees();
  if (keuze === 'ja') startGA(); else { stopGA(); if (keuze === null) melding(); }
  if (CF_TOKEN) script('https://static.cloudflareinsights.com/beacon.min.js', { type: 'module', 'data-cf-beacon': JSON.stringify({ token: CF_TOKEN }) });
})();
