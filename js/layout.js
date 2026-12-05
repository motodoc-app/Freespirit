/* Shared page chrome for every page: icon sprite, announcement, header, mega menu (top),
   and footer, cart drawer, mobile nav, sticky bar, toast (bottom).
   Finnish source; English comes from js/i18n.js like the rest of the page.
   This file is loaded right after <body> opens so the header paints with the page. */
(() => {
  const page = document.body.dataset.page || "home";
  const cur = p => (p === page ? ' aria-current="page"' : "");

  const top = `<a class="skip" href="#main">Siirry sisältöön</a>
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <symbol id="i-bag" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M8.25 8.25V6a2.25 2.25 0 0 1 2.25-2.25h3A2.25 2.25 0 0 1 15.75 6v2.25m-11.25 0h15l-1.05 11.12a1.5 1.5 0 0 1-1.49 1.38H6.79a1.5 1.5 0 0 1-1.49-1.38L4.5 8.25Z"/></symbol>
  <symbol id="i-search" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.5" d="m20.5 20.5-5.2-5.2m1.7-4.55a6.25 6.25 0 1 1-12.5 0 6.25 6.25 0 0 1 12.5 0Z"/></symbol>
  <symbol id="i-menu" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M21 5.25H3M21 12H3m18 6.75H3"/></symbol>
  <symbol id="i-x" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.5" d="m18 6-12 12M6 6l12 12"/></symbol>
  <symbol id="i-left" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M15.5 19 8.5 12l7-7"/></symbol>
  <symbol id="i-right" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.5" d="m8.5 5 7 7-7 7"/></symbol>
  <symbol id="i-plus" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" d="M12 5v14M5 12h14"/></symbol>
  <symbol id="i-check" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" d="m5 12.5 4.5 4.5L19 7.5"/></symbol>
  <symbol id="i-star" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M12 3.5 14.6 9l6 .6-4.5 4 1.3 5.9L12 16.5l-5.4 3 1.3-5.9-4.5-4 6-.6L12 3.5Z"/></symbol>
  <symbol id="i-truck" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M2.75 6.75h11v9.5h-11zM13.75 9.75h4l3.5 3.5v3h-7.5M6.5 18.75a1.75 1.75 0 1 0 0-3.5 1.75 1.75 0 0 0 0 3.5Zm11 0a1.75 1.75 0 1 0 0-3.5 1.75 1.75 0 0 0 0 3.5Z"/></symbol>
  <symbol id="i-cloche" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M3 17.25h18M4.5 17.25a7.5 7.5 0 0 1 15 0M12 9.75V7.5m-1.5 0h3"/></symbol>
  <symbol id="i-shield" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M12 3 4.5 6v5.25c0 4.5 3.2 8.25 7.5 9.75 4.3-1.5 7.5-5.25 7.5-9.75V6L12 3Z"/><path fill="none" stroke="currentColor" stroke-width="1.5" d="m8.75 12 2.25 2.25 4.25-4.5"/></symbol>
  <symbol id="i-pause" viewBox="0 0 24 24"><path fill="currentColor" d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></symbol>
  <symbol id="i-play" viewBox="0 0 24 24"><path fill="currentColor" d="M8 5.5v13l11-6.5z"/></symbol>
  <symbol id="i-people" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M9 11.25a3.75 3.75 0 1 0 0-7.5 3.75 3.75 0 0 0 0 7.5Zm-6 9a6 6 0 0 1 12 0m1.5-9a3 3 0 1 0 0-6m2.25 15a5.25 5.25 0 0 0-3-4.75"/></symbol>
  <symbol id="i-medal" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M8 2.75h8l-2.2 5.5h-3.6L8 2.75Z"/><circle cx="12" cy="15" r="5.75" fill="none" stroke="currentColor" stroke-width="1.5"/><path fill="currentColor" d="m12 11.9 1 2 2.2.3-1.6 1.5.4 2.2-2-1-2 1 .4-2.2-1.6-1.5 2.2-.3 1-2Z"/></symbol>
  <symbol id="i-pin" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M12 21s-6.75-6.1-6.75-11.25a6.75 6.75 0 0 1 13.5 0C18.75 14.9 12 21 12 21Z"/><circle cx="12" cy="9.75" r="2.25" fill="none" stroke="currentColor" stroke-width="1.5"/></symbol>
  <symbol id="i-mail" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M3.75 6h16.5v12H3.75zM3.75 6.75 12 13l8.25-6.25"/></symbol>
  <symbol id="i-phone" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M4.5 4.5h4l1.5 4-2.25 1.5a11 11 0 0 0 6.25 6.25L15.5 14l4 1.5v4a1.5 1.5 0 0 1-1.5 1.5A15.5 15.5 0 0 1 3 6a1.5 1.5 0 0 1 1.5-1.5Z"/></symbol>
  <symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.25" fill="none" stroke="currentColor" stroke-width="1.5"/><path fill="none" stroke="currentColor" stroke-width="1.5" d="M12 7.5V12l3 2"/></symbol>
  <symbol id="i-gift" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M3.75 8.25h16.5v3.5H3.75zM5.25 11.75h13.5v8.5H5.25zM12 8.25v12M12 8.25S10.5 3.75 8 4.5s-.5 3.75 4 3.75Zm0 0s1.5-4.5 4-3.75.5 3.75-4 3.75Z"/></symbol>
</svg>
<div class="util">
  <div class="wrap util-in">
    <div class="lang" id="langSwitch" role="group" aria-label="Kieli / Language"><button data-lang="fi" aria-pressed="true" lang="fi">FI</button><button data-lang="en" aria-pressed="false" lang="en">EN</button></div>
    <ul class="util-links">
      <li><a href="yhteystiedot.html#myymala">Löydä myymälä</a></li>
      <li><a href="yhteystiedot.html">Apua</a></li>
      <li><a href="index.html#club">Liity jäseneksi</a></li>
      <li><a href="https://freespiritdrink.com/">Kirjaudu</a></li>
    </ul>
  </div>
</div>
<header class="header" id="top">
  <div class="wrap header-in">
    <a href="index.html" class="logo" aria-label="Free Spirit etusivu">free spirit <b>0%</b></a>
    <nav aria-label="Päävalikko">
      <ul class="nav">
        <li class="has-mega"><a href="juomat.html" aria-expanded="false" aria-controls="mega"${cur("juomat")}>Juomat</a></li>
        <li><a href="loyda.html"${cur("loyda")}>Löydä juomasi</a></li>
        <li><a href="lahjat.html" class="hot"${cur("lahjat")}>Joululahjat</a></li>
        <li><a href="tastingit.html"${cur("tastingit")}>Tastingit</a></li>
        <li><a href="b2b.html"${cur("b2b")}>B2B</a></li>
        <li><a href="yhteystiedot.html"${cur("yhteystiedot")}>Yhteystiedot</a></li>
      </ul>
    </nav>
    <div class="header-tools">
      <div class="lang lang-h" role="group" aria-label="Kieli / Language"><button data-lang="fi" aria-pressed="true" lang="fi">FI</button><button data-lang="en" aria-pressed="false" lang="en">EN</button></div>
      <label class="search">
        <svg width="24" height="24"><use href="#i-search"/></svg>
        <span class="sr-only">Hae</span>
        <input type="search" placeholder="Hae" id="searchInput" enterkeyhint="search">
      </label>
      <button class="icon-btn" id="cartBtn" aria-label="Ostoskori">
        <svg><use href="#i-bag"/></svg><span class="cart-count" id="cartCount"></span>
      </button>
      <button class="icon-btn menu-btn" id="menuBtn" aria-label="Valikko"><svg><use href="#i-menu"/></svg></button>
    </div>
  </div>
  <div class="mega" id="mega" role="region" aria-label="Juomat">
    <div class="mega-in">
      <div><h4>Juomat</h4><ul>
        <li><a href="juomat.html?f=kuohuviinit">Kuohuviinit</a></li>
        <li><a href="juomat.html?f=viinit">Viinit</a></li>
        <li><a href="juomat.html?f=spiritit">Spiritit &amp; cocktailit</a></li>
        <li><a href="juomat.html?f=sale">Tarjoukset</a></li>
        <li><a href="juomat.html">Kaikki juomat</a></li></ul></div>
      <div><h4>Lahjat</h4><ul>
        <li><a href="lahjat.html">Joululahjat</a></li>
        <li><a href="lahjat.html#lahjakortit">Lahjakortit</a></li>
        <li><a href="juomat.html#paketit">Paketit</a></li>
        <li><a href="b2b.html">Yrityslahjat</a></li></ul></div>
      <div><h4>Tutustu</h4><ul>
        <li><a href="loyda.html">Löydä juomasi</a></li>
        <li><a href="cocktailit.html">Cocktailit</a></li>
        <li><a href="tastingit.html">Tastingit</a></li>
        <li><a href="tarina.html">Tarinamme</a></li>
        <li><a href="toimitus.html">Tilaus ja toimitus</a></li></ul></div>
      <a class="mega-card" href="loyda.html"><img src="assets/c/negroni.webp" alt="" loading="lazy"><span>Löydä juomasi →</span></a>
    </div>
  </div>
</header>
<div class="announce" role="region" aria-label="Tiedotteet">
  <div class="announce-track">
    <p class="announce-item is-on">Ilmainen toimitus yli 50 €. <a href="toimitus.html">Lue lisää</a></p>
    <p class="announce-item">Lahjakortti sähköpostiin 12 tunnissa. <a href="lahjat.html#lahjakortit">Osta lahjakortti</a></p>
    <p class="announce-item">Maista koko valikoimaa Helsingissä. <a href="yhteystiedot.html#myymala">Löydä myymälä</a></p>
  </div>
</div>`;

  const bottom = `<footer class="footer">
  <div class="wrap">
    <div class="footer-grid">
      <div><h4>Kauppa</h4><ul>
        <li><a href="juomat.html?f=kuohuviinit">Kuohuviinit</a></li>
        <li><a href="juomat.html?f=viinit">Viinit</a></li>
        <li><a href="juomat.html?f=spiritit">Spiritit</a></li>
        <li><a href="juomat.html#paketit">Paketit</a></li>
        <li><a href="lahjat.html">Lahjat</a></li></ul></div>
      <div><h4>Apua</h4><ul>
        <li><a href="yhteystiedot.html">Yhteystiedot</a></li>
        <li><a href="toimitus.html">Tilaus ja toimitus</a></li>
        <li><a href="toimitus.html#palautukset">Palautukset</a></li>
        <li><a href="https://freespiritdrink.com/">Oma tili</a></li></ul></div>
      <div><h4>Free Spirit</h4><ul>
        <li><a href="tarina.html">Tarinamme</a></li>
        <li><a href="yhteystiedot.html#myymala">Myymälä</a></li>
        <li><a href="tastingit.html">Tastingit</a></li>
        <li><a href="b2b.html">B2B &amp; HoReCa</a></li></ul></div>
      <div><h4>Seuraa</h4><ul>
        <li><a href="https://www.instagram.com/">Instagram</a></li>
        <li><a href="https://www.facebook.com/">Facebook</a></li>
        <li><a href="https://www.linkedin.com/">LinkedIn</a></li>
        <li><a href="https://www.tiktok.com/">TikTok</a></li></ul></div>
      <div><h4>Free Spirit Drinks Oy</h4><ul class="footer-contact">
        <li>Fabianinkatu 31, 00100 Helsinki</li>
        <li><a href="mailto:contact@freespiritdrink.com">contact@freespiritdrink.com</a></li>
        <li><a href="tel:+358406617057">+358 40 661 7057</a></li></ul></div>
    </div>
    <div class="footer-bottom">
      <span>© 2026 Free Spirit. Intoxicatingly exceptional non‑alcoholic options™</span>
      <span>Konseptisivu – tilaukset ohjataan freespiritdrink.com-kauppaan.</span>
    </div>
  </div>
</footer>

<div class="scrim" id="scrim"></div>
<aside class="drawer" id="drawer" aria-label="Ostoskori" aria-hidden="true">
  <div class="drawer-head">
    <h2>Ostoskori</h2>
    <button class="icon-btn" id="drawerClose" aria-label="Sulje"><svg><use href="#i-x"/></svg></button>
  </div>
  <div class="ship" id="ship"><p id="shipMsg"></p><div class="ship-bar"><i id="shipBar"></i></div></div>
  <div class="drawer-body" id="drawerBody"></div>
  <div class="drawer-foot" id="drawerFoot"></div>
</aside>

<div class="mnav" id="mnav" aria-hidden="true">
  <div style="display:flex;justify-content:space-between;align-items:center">
    <span class="logo">free spirit <b>0%</b></span>
    <button class="icon-btn" id="mnavClose" aria-label="Sulje"><svg><use href="#i-x"/></svg></button>
  </div>
  <ul>
    <li><a href="juomat.html">Juomat <span>›</span></a></li>
    <li><a href="loyda.html">Löydä juomasi <span>›</span></a></li>
    <li><a href="lahjat.html">Joululahjat <span>›</span></a></li>
    <li><a href="cocktailit.html">Cocktailit <span>›</span></a></li>
    <li><a href="tastingit.html">Tastingit <span>›</span></a></li>
    <li><a href="b2b.html">B2B <span>›</span></a></li>
    <li><a href="tarina.html">Tarinamme <span>›</span></a></li>
    <li><a href="yhteystiedot.html">Yhteystiedot <span>›</span></a></li>
  </ul>
  <div class="lang lang-m" id="langSwitchM" role="group" aria-label="Kieli / Language"><button data-lang="fi" aria-pressed="true" lang="fi">Suomi</button><button data-lang="en" aria-pressed="false" lang="en">English</button></div>
  <div class="mnav-cta">
    <a class="btn btn-dark btn-block" href="loyda.html">Löydä juomasi</a>
    <a class="btn btn-line btn-block" href="https://freespiritdrink.com/">Kirjaudu</a>
  </div>
</div>

<div class="mbar" id="mbar">
  <a class="btn btn-line" href="loyda.html">Löydä juomasi</a>
  <button class="btn btn-dark" id="mbarCart">Ostoskori</button>
</div>

<!-- Welcome offer [reciprocity + loss aversion]: 10 % + free tasting invite, once per visitor -->
<button class="wl-teaser" id="wlTeaser" hidden><span>−10 % ja ilmainen maistelu</span><svg><use href="#i-right"/></svg></button>
<div class="wl" id="welcome" hidden>
  <div class="wl-scrim" data-wl-close></div>
  <div class="wl-card" role="dialog" aria-modal="true" aria-labelledby="wlH">
    <button class="wl-x" data-wl-close aria-label="Sulje"><svg><use href="#i-x"/></svg></button>
    <div class="wl-media"><img src="assets/come-taste.webp" alt="" loading="lazy"></div>
    <div class="wl-body">
      <div class="wl-ask">
        <p class="eyebrow">Tervetuloa</p>
        <h2 class="wl-h" id="wlH">10 % ensimmäisestä tilauksesta.</h2>
        <p class="wl-sub">Ja kutsu ilmaiseen maisteluun Helsingin myymäläämme.</p>
        <form id="wlForm" novalidate>
          <label class="sr-only" for="wlName"><span>Etunimi</span></label>
          <input id="wlName" type="text" placeholder="Etunimi" autocomplete="given-name">
          <label class="sr-only" for="wlEmail"><span>Sähköposti</span></label>
          <input id="wlEmail" type="email" placeholder="Sähköpostiosoite" autocomplete="email" required>
          <label class="wl-consent"><input type="checkbox" id="wlConsent"><span>Haluan uutiskirjeen ja tarjouksia. Voin perua milloin vain.</span></label>
          <button class="btn btn-dark btn-block" type="submit">Lähetä koodini</button>
          <p class="wl-err" id="wlErr" role="alert"></p>
        </form>
        <button class="wl-no" data-wl-close>Ei kiitos</button>
      </div>
      <div class="wl-done" hidden>
        <p class="eyebrow">Koodisi</p>
        <p class="wl-code">TERVETULOA10</p>
        <p class="wl-sub">Voimassa 7 päivää. Lähetimme koodin ja maistelukutsun myös sähköpostiisi.</p>
        <a class="btn btn-dark btn-block" href="juomat.html">Aloita ostokset</a>
      </div>
    </div>
  </div>
</div>

<div class="toast" id="toast" role="status" aria-live="polite"></div>`;

  document.currentScript.insertAdjacentHTML("beforebegin", top);
  // The bottom chrome goes in at the end of <body>, before app.js runs (see app.js first line).
  (window.FS = window.FS || {}).renderBottom = () => {
    const slot = document.getElementById("bottom-slot");
    if (slot) slot.outerHTML = bottom;
  };
})();
