/* ============================================================
   TRADUCTION AUTOMATIQUE — Carrière Kacou
   ------------------------------------------------------------
   - FR / EN / DE : traductions écrites à la main (script.js, setLang)
   - Autres langues : traduction automatique Google (menu 🌐)
   - Le choix est mémorisé d'une page à l'autre
   - À la 1ère visite, la langue du navigateur est détectée
   ============================================================ */
(function () {
  'use strict';

  var KEY  = 'kacou_lang';        // langue choisie : fr / en / de
  var AUTO = 'kacou_lang_auto';   // la détection automatique a déjà eu lieu
  var INTERNAL = ['fr', 'en', 'de'];
  var GOOGLE = {
    'es': 'Español', 'pt': 'Português', 'ar': 'العربية', 'zh-CN': '中文',
    'it': 'Italiano', 'nl': 'Nederlands', 'ru': 'Русский', 'tr': 'Türkçe'
  };

  /* ---------- Petits outils ---------- */
  function store(k, v) {
    try {
      if (v === undefined) return localStorage.getItem(k);
      localStorage.setItem(k, v);
    } catch (e) { return null; }
  }

  function getGoogleLang() {
    var m = document.cookie.match(/(?:^|;\s*)googtrans=\/[^\/]+\/([^;]+)/);
    var l = m ? decodeURIComponent(m[1]) : null;
    return (l && GOOGLE[l]) ? l : null;
  }

  function setGoogleCookie(lang) {
    var v = '/fr/' + lang;
    var tail = '; max-age=' + (60 * 60 * 24 * 30) + '; path=/';
    document.cookie = 'googtrans=' + v + tail;
    document.cookie = 'googtrans=' + v + tail + '; domain=' + location.hostname;
  }

  function clearGoogleCookie() {
    var past = '; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
    document.cookie = 'googtrans=' + past;
    document.cookie = 'googtrans=' + past + '; domain=' + location.hostname;
    document.cookie = 'googtrans=' + past + '; domain=.' + location.hostname;
  }

  /* ---------- Sélecteur FR / EN / DE existant : on le « branche » ---------- */
  var originalSetLang = (typeof window.setLang === 'function') ? window.setLang : null;

  if (originalSetLang) {
    window.setLang = function (lang) {
      store(KEY, lang);
      store(AUTO, '1');
      // Si Google traduisait la page, on le coupe proprement (rechargement)
      if (getGoogleLang()) {
        clearGoogleCookie();
        location.reload();
        return;
      }
      return originalSetLang(lang);
    };
  }

  /* ---------- Traduction Google (chargée seulement si utile) ---------- */
  function loadGoogle() {
    var box = document.createElement('div');
    box.id = 'google_translate_element';
    box.setAttribute('translate', 'no');
    document.body.appendChild(box);

    window.googleTranslateElementInit = function () {
      new google.translate.TranslateElement({
        pageLanguage: 'fr',
        includedLanguages: Object.keys(GOOGLE).join(','),
        autoDisplay: false
      }, 'google_translate_element');
    };

    var s = document.createElement('script');
    s.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    s.async = true;
    document.head.appendChild(s);
  }

  /* ---------- Menu « autres langues » ---------- */
  function injectStyles() {
    var css =
      '.lang-more{background:#111;border:1px solid #222;color:#999;font-size:10px;font-weight:800;' +
      'letter-spacing:1px;text-transform:uppercase;padding:6px 4px;margin-left:4px;cursor:pointer;max-width:92px}' +
      '.lang-more:hover,.lang-more.active{color:#fff}' +
      '.lang-more.active{background:var(--primary,#D4AF37);color:#000}' +
      /* masquer la barre et les infobulles de Google */
      'body > .skiptranslate,iframe.goog-te-banner-frame,.goog-te-banner-frame{display:none!important}' +
      'body{top:0!important}' +
      '#goog-gt-tt,.goog-tooltip,.goog-tooltip:hover{display:none!important}' +
      '.goog-text-highlight{background:none!important;box-shadow:none!important}' +
      '#google_translate_element{display:none!important}';
    var st = document.createElement('style');
    st.textContent = css;
    document.head.appendChild(st);
  }

  function buildSelect(current) {
    var sel = document.createElement('select');
    sel.className = 'lang-more notranslate' + (current ? ' active' : '');
    sel.setAttribute('translate', 'no');
    sel.setAttribute('aria-label', 'Autres langues');

    var first = document.createElement('option');
    first.value = '';
    first.textContent = '🌐 +';
    sel.appendChild(first);

    Object.keys(GOOGLE).forEach(function (code) {
      var o = document.createElement('option');
      o.value = code;
      o.textContent = GOOGLE[code];
      sel.appendChild(o);
    });
    if (current) sel.value = current;

    sel.addEventListener('change', function () {
      if (!sel.value) return;
      store(AUTO, '1');
      store(KEY, 'fr');
      setGoogleCookie(sel.value);
      location.reload();
    });
    return sel;
  }

  function addMenus(current) {
    var parents = [];
    document.querySelectorAll('.lang-btn').forEach(function (b) {
      if (b.parentNode && parents.indexOf(b.parentNode) === -1) parents.push(b.parentNode);
    });
    parents.forEach(function (p) {
      p.classList.add('notranslate');
      p.setAttribute('translate', 'no');
      var sel = buildSelect(current);
      // Menu mobile : mêmes proportions que les boutons FR / EN / DE
      if (!p.classList.contains('lang-switcher')) {
        sel.style.flex = '1';
        sel.style.padding = '14px';
        sel.style.maxWidth = 'none';
      }
      p.appendChild(sel);
    });
  }

  /* ---------- Démarrage ---------- */
  function init() {
    injectStyles();

    // Le nom de la marque ne doit jamais être traduit
    document.querySelectorAll('[class*="logo"]').forEach(function (el) {
      el.classList.add('notranslate');
      el.setAttribute('translate', 'no');
    });

    // 1) Google traduit déjà la page (choix précédent)
    var g = getGoogleLang();
    if (g) {
      addMenus(g);
      loadGoogle();
      return;
    }

    addMenus(null);

    // 2) Première visite : détection de la langue du navigateur
    var lang = store(KEY);
    if (!store(AUTO)) {
      store(AUTO, '1');
      if (store(AUTO) === '1') { // le navigateur accepte bien la mémorisation
        var nav = ((navigator.languages && navigator.languages[0]) || navigator.language || 'fr').toLowerCase();
        var p = nav.split('-')[0];
        if (INTERNAL.indexOf(p) > -1) {
          lang = p;
          store(KEY, p);
        } else {
          var gl = (p === 'zh') ? 'zh-CN' : p;
          if (GOOGLE[gl]) {
            setGoogleCookie(gl);
            location.reload();
            return;
          }
        }
      }
    }

    // 3) Langue manuelle (FR / EN / DE) mémorisée
    if (originalSetLang && lang && lang !== 'fr' && INTERNAL.indexOf(lang) > -1) {
      originalSetLang(lang);
    }
  }

  // On attend que script.js ait fini ses propres initialisations
  function start() { setTimeout(init, 60); }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
