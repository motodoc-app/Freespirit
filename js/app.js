/* Free Spirit concept — interactions
   Conversion mechanics are annotated with [CRO] comments. */
(() => {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const eur = n => (Math.round(n * 100) / 100).toLocaleString("fi-FI", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }) + " €";
  const P = FS.byId;

  /* ---------------- Cart state (persisted) ---------------- */
  const KEY = "fs_cart_v1";
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem(KEY)) || []; } catch { cart = []; }
  cart = cart.filter(l => P[l.id]);
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch {} };
  const subtotal = () => cart.reduce((s, l) => s + P[l.id].price * l.q, 0);
  const savings = () => cart.reduce((s, l) => s + ((P[l.id].reg || P[l.id].price) - P[l.id].price) * l.q, 0);
  const count = () => cart.reduce((s, l) => s + l.q, 0);

  function add(id, q = 1, { silent = false } = {}) {
    id = +id; if (!P[id]) return;
    const l = cart.find(x => x.id === id);
    l ? (l.q += q) : cart.push({ id, q });
    save(); renderCart();
    const c = $("#cartCount"); c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump");
    if (!silent) toast(P[id]);
    track("add_to_cart", { id, q });
  }
  function setQty(id, q) {
    const l = cart.find(x => x.id === id); if (!l) return;
    l.q = q; if (l.q <= 0) cart = cart.filter(x => x.id !== id);
    save(); renderCart();
  }

  /* ---------------- Product card ---------------- */
  function badgeHTML(p) {
    const b = [];
    if (p.reg) b.push(`<span class="badge badge-sale">−${Math.round((1 - p.price / p.reg) * 100)} %</span>`);
    if (p.rank && p.rank <= 3) b.push(`<span class="badge badge-dark">Bestseller</span>`);
    return b.join("");
  }
  function card(p) {
    const flag = p.reg ? `<p class="pcard-flag">Tarjous</p>` : p.flag ? `<p class="pcard-flag neutral">${p.flag}</p>` : "";
    return `<article class="pcard">
      <a class="pcard-media" href="${FS.url(p)}" aria-label="${p.brand} ${p.name}">
        <div class="pcard-badges">${badgeHTML(p)}</div>
        <img src="${FS.img(p)}" alt="${p.brand} – ${p.name}" loading="lazy" width="800" height="800">
      </a>
      <button class="quick-add" data-add="${p.id}" aria-label="Lisää koriin: ${p.brand} ${p.name}"><svg><use href="#i-plus"/></svg><span class="ql">Lisää</span></button>
      <div class="pcard-body">
        ${flag}
        <h3 class="pcard-name">${p.brand} – ${p.name}</h3>
        <p class="pcard-type">${p.type}</p>
        ${p.note ? `<p class="pcard-note">${p.note}</p>` : ""}
        <div class="price">${eur(p.price)}${p.reg ? ` <s>${eur(p.reg)}</s>` : ""}</div>
      </div>
    </article>`;
  }

  /* ---------------- Rails ---------------- */
  const shoppable = FS.products.filter(p => !p.mini && !p.gc && !p.bundle);
  const best = [...shoppable].sort((a, b) => a.rank - b.rank).slice(0, 10);
  $("#railBest").innerHTML = best.map(card).join("");

  $("#railMoments").innerHTML = FS.moments.map(m => `
    <a class="moment" href="#valikoima" data-moment="${m.key}">
      <img src="assets/${m.img}.webp" alt="" loading="lazy">
      <div class="moment-copy"><p>${m.kicker}</p><h3 class="display d-m">${m.title}</h3><span class="btn btn-light btn-sm">Osta nyt</span></div>
    </a>`).join("");

  $("#railCocktails").innerHTML = FS.cocktails.map((c, i) => {
    const total = c.items.reduce((s, id) => s + P[id].price, 0);
    return `<article class="cocktail">
      <img src="assets/c/${c.img}.webp" alt="${c.name}" loading="lazy">
      <div class="cocktail-body">
        <h3>${c.name}</h3><p>${c.desc} · ${c.time}</p>
        <div class="row"><span>Ainekset ${eur(total)}</span><button class="btn btn-dark btn-sm" data-recipe="${i}">Osta ainekset</button></div>
      </div></article>`;
  }).join("");

  $$("[data-rail]").forEach(btn => btn.addEventListener("click", () => {
    const r = document.getElementById(btn.dataset.rail);
    r.scrollBy({ left: +btn.dataset.dir * r.clientWidth * 0.8, behavior: "smooth" });
  }));
  function railState() {
    $$(".rail").forEach(r => {
      const prev = $(`[data-rail="${r.id}"][data-dir="-1"]`), next = $(`[data-rail="${r.id}"][data-dir="1"]`);
      if (!prev) return;
      prev.disabled = r.scrollLeft < 8;
      next.disabled = r.scrollLeft + r.clientWidth > r.scrollWidth - 8;
    });
  }
  $$(".rail").forEach(r => r.addEventListener("scroll", railState, { passive: true }));
  railState();

  /* ---------------- Bundles [CRO: anchoring + decoy, middle option featured] ---------------- */
  const bundleDefs = [
    { id: 6906, tag: "Säästä 5 €", perks: ["2 × Grand Cuvée", "Sommelierien suosikki", "Täydellinen juhlaan"] },
    { id: 9114, tag: "Suosituin", featured: true, perks: ["Koko spritz-ilta valmiina", "1 × Bella Limoncello", "2 × Noughty kuohuviini", "Ilmainen toimitus"] },
    { id: 7268, tag: "3 pulloa", perks: ["Ravintoloiden suosimat", "Kolme eri tyyliä", "Ilmainen toimitus"] }
  ];
  $("#bundles").innerHTML = bundleDefs.map(d => {
    const p = P[d.id];
    return `<article class="bundle ${d.featured ? "featured" : ""} reveal">
      <span class="badge ${d.featured ? "badge-aqua" : ""} bundle-tag">${d.tag}</span>
      <img src="${FS.img(p)}" alt="${p.name}" loading="lazy">
      <div class="bundle-body">
        <h3>${p.brand === "Free Spirit" ? p.name : p.brand + " " + p.name}</h3>
        <p class="bundle-sub">${p.note}</p>
        <ul>${d.perks.map(x => `<li>${x}</li>`).join("")}</ul>
        <div class="price">${eur(p.price)}${p.reg ? ` <s>${eur(p.reg)}</s>` : ""}</div>
        <button class="btn ${d.featured ? "btn-aqua" : "btn-dark"} btn-block" data-add="${p.id}">Lisää koriin</button>
      </div></article>`;
  }).join("");

  /* ---------------- Catalogue with filter chips ---------------- */
  const filters = [
    { k: "all", label: "Kaikki", fn: () => true },
    { k: "kuohuviinit", label: "Kuohuviinit", fn: p => p.cat === "kuohuviinit" },
    { k: "viinit", label: "Viinit", fn: p => p.cat === "viinit" },
    { k: "spiritit", label: "Spiritit & cocktailit", fn: p => p.cat === "spiritit" },
    { k: "sale", label: "Tarjoukset", fn: p => !!p.reg },
    ...FS.moments.map(m => ({ k: "m-" + m.key, label: m.title, fn: p => p.moment.includes(m.key), hidden: true }))
  ];
  const catalogue = FS.products.filter(p => !p.mini && !p.gc);
  let activeFilter = "all", query = "";
  function renderChips() {
    $("#chips").innerHTML = filters.filter(f => !f.hidden || f.k === activeFilter).map(f => {
      const n = catalogue.filter(f.fn).length;
      return `<button class="chip" data-filter="${f.k}" aria-pressed="${f.k === activeFilter}">${f.label}<span class="n">${n}</span></button>`;
    }).join("");
  }
  function renderGrid() {
    const f = filters.find(x => x.k === activeFilter);
    const q = query.trim().toLowerCase();
    const list = catalogue.filter(f.fn).filter(p => !q || `${p.brand} ${p.name} ${p.type} ${p.note || ""}`.toLowerCase().includes(q))
      .sort((a, b) => a.rank - b.rank);
    $("#grid").innerHTML = list.length ? list.map(card).join("") :
      `<p style="grid-column:1/-1;color:var(--muted)">Ei osumia haulle ”${q}”. <a class="link-u" href="#loyda">Kokeile juomanvalitsinta</a></p>`;
  }
  $("#chips").addEventListener("click", e => {
    const b = e.target.closest("[data-filter]"); if (!b) return;
    activeFilter = b.dataset.filter; renderChips(); renderGrid();
  });
  $("#railMoments").addEventListener("click", e => {
    const a = e.target.closest("[data-moment]"); if (!a) return;
    activeFilter = "m-" + a.dataset.moment; renderChips(); renderGrid();
  });
  $("#searchInput").addEventListener("input", e => {
    query = e.target.value; activeFilter = "all"; renderChips(); renderGrid();
    if (query.length === 1) document.getElementById("valikoima").scrollIntoView({ behavior: "smooth" });
  });
  renderChips(); renderGrid();

  /* ---------------- Drink finder [CRO: commitment & consistency, reduces choice overload] ---------------- */
  const Q = [
    { key: "moment", label: "Mikä on hetki?", opts: [
      { v: "dinner", e: "🍽️", t: "Illallinen", s: "Ruoan kanssa" },
      { v: "celebrate", e: "🥂", t: "Juhla", s: "Malja ja kuplat" },
      { v: "sauna", e: "🌲", t: "Sauna & mökki", s: "Raikasta ja kevyttä" },
      { v: "party", e: "🍸", t: "Ilta ystävien kanssa", s: "Cocktailit" },
      { v: "gift", e: "🎁", t: "Lahja", s: "Vaikuttava antaa" },
      { v: "self", e: "🕯️", t: "Hetki itselle", s: "Rauhallinen ilta" } ] },
    { key: "taste", label: "Millaisesta mausta pidät?", opts: [
      { v: "dry", e: "🍋", t: "Kuiva & tyylikäs", s: "Ei liian makeaa" },
      { v: "fresh", e: "🌿", t: "Raikas", s: "Hapokas ja kevyt" },
      { v: "fruity", e: "🍓", t: "Hedelmäinen", s: "Marjaa ja kukkaa" },
      { v: "full", e: "🪵", t: "Täyteläinen", s: "Tammi, mauste, syvyys" },
      { v: "bitter", e: "🍊", t: "Katkera & yrttinen", s: "Spritz- ja Negroni-fani" },
      { v: "any", e: "✨", t: "Yllätä minut", s: "Sommelierin valinta" } ] },
    { key: "style", label: "Mitä lasiin?", opts: [
      { v: "bubbles", e: "🍾", t: "Kuplia", s: "Kuohuviini" },
      { v: "wine", e: "🍷", t: "Viiniä", s: "Puna-, valko-, orange" },
      { v: "cocktail", e: "🧊", t: "Cocktail", s: "Spirit tai valmis drinkki" },
      { v: "any", e: "🎲", t: "Kaikki käy", s: "Näytä parhaat" } ] }
  ];
  const ans = {}; let step = 0;
  const quiz = $("#quiz");

  function score(p) {
    let s = 0;
    if (p.moment.includes(ans.moment)) s += 4;
    if (ans.taste === "any") s += 1; else if (p.taste.includes(ans.taste)) s += 3;
    if (ans.style === "any") s += 1; else if (p.style === ans.style) s += 3;
    if (ans.moment === "gift" && p.bundle) s += 2;
    s -= p.rank / 100; // tie-break toward bestsellers (social proof)
    return s;
  }
  function renderQuiz() {
    const prog = `<div class="quiz-progress">${Q.map((_, i) => `<i class="${i < step || step === Q.length ? "done" : ""}"></i>`).join("")}</div>`;
    if (step < Q.length) {
      const q = Q[step];
      quiz.innerHTML = `${prog}
        <p class="quiz-step-label">Kysymys ${step + 1}/${Q.length}</p>
        <h3 class="quiz-q">${q.label}</h3>
        <div class="quiz-opts">${q.opts.map(o => `<button class="quiz-opt ${ans[q.key] === o.v ? "sel" : ""}" data-v="${o.v}"><span class="e" aria-hidden="true">${o.e}</span><b>${o.t}</b><small>${o.s}</small></button>`).join("")}</div>
        <div class="quiz-foot">${step ? `<button class="quiz-back" data-back>← Takaisin</button>` : "<span></span>"}<span style="color:#a1a1a6;font-size:13px">${["n. 30 s", "n. 20 s", "viimeinen!"][step]}</span></div>`;
      return;
    }
    const picks = FS.products.filter(p => !p.mini && !p.gc).map(p => ({ p, s: score(p) })).sort((a, b) => b.s - a.s).slice(0, 3).map(x => x.p);
    const total = picks.reduce((s, p) => s + p.price, 0);
    const pct = [98, 94, 91];
    quiz.innerHTML = `${prog}
      <p class="quiz-step-label">Valmis ✓</p>
      <h3 class="quiz-q">Sinun kolme juomaasi</h3>
      <div class="quiz-results">${picks.map((p, i) => `
        <div class="qr-item"><img src="${FS.img(p)}" alt="">
          <div><span class="match">${pct[i]} % osuma</span><b>${p.brand} – ${p.name}</b><small>${p.note || p.type}</small></div>
          <div style="text-align:right"><div class="p">${eur(p.price)}</div><button class="btn btn-light btn-sm" style="margin-top:6px;height:32px;padding:0 12px" data-add="${p.id}">Lisää</button></div>
        </div>`).join("")}</div>
      <div class="quiz-total"><span>Koko setti (${picks.length} pulloa)</span><strong>${eur(total)}</strong></div>
      <button class="btn btn-aqua btn-block" data-add-set="${picks.map(p => p.id).join(",")}">Lisää kaikki koriin</button>
      <p class="quiz-ship">${total >= FS.FREE_SHIPPING ? "✓ Setti ylittää 50 € – toimitus on ilmainen" : `Lisää ${eur(FS.FREE_SHIPPING - total)} niin toimitus on ilmainen`}</p>
      <div class="quiz-foot"><button class="quiz-back" data-restart>↺ Aloita alusta</button><a class="quiz-back" href="#valikoima">Selaa itse →</a></div>`;
    track("quiz_complete", ans);
  }
  quiz.addEventListener("click", e => {
    const o = e.target.closest(".quiz-opt");
    if (o) {
      ans[Q[step].key] = o.dataset.v; o.classList.add("sel");
      setTimeout(() => { step++; renderQuiz(); }, 180);
      return;
    }
    if (e.target.closest("[data-back]")) { step = Math.max(0, step - 1); renderQuiz(); }
    if (e.target.closest("[data-restart]")) { step = 0; Object.keys(ans).forEach(k => delete ans[k]); renderQuiz(); }
    const set = e.target.closest("[data-add-set]");
    if (set) {
      set.dataset.addSet.split(",").forEach(id => add(id, 1, { silent: true }));
      set.textContent = "Lisätty koriin ✓"; openCart();
    }
  });
  renderQuiz();

  /* ---------------- Gift section [CRO: honest urgency — real Christmas date + real 12 h e-gift card] ---------------- */
  let gcSel = 6787;
  $$(".gc").forEach(b => b.addEventListener("click", () => {
    $$(".gc").forEach(x => x.setAttribute("aria-pressed", "false"));
    b.setAttribute("aria-pressed", "true"); gcSel = +b.dataset.gc;
  }));
  $("#giftAdd").addEventListener("click", () => add(gcSel));
  function tick() {
    const target = new Date(FS.XMAS_LAST_ORDER || FS.CHRISTMAS).getTime();
    let d = Math.max(0, target - Date.now());
    const days = Math.floor(d / 864e5); d -= days * 864e5;
    const hrs = Math.floor(d / 36e5); d -= hrs * 36e5;
    const min = Math.floor(d / 6e4);
    $("#countdown").innerHTML = [[days, "päivää"], [hrs, "tuntia"], [min, "min"]].map(([n, l]) => `<div><strong>${String(n).padStart(2, "0")}</strong><span>${l}</span></div>`).join("") +
      `<div style="background:none;text-align:left;display:flex;align-items:center;font-size:14px;max-width:150px;line-height:1.3">${FS.XMAS_LAST_ORDER ? "viimeiseen tilauspäivään jouluksi" : "jouluaattoon"}</div>`;
  }
  tick(); setInterval(tick, 30000);

  /* ---------------- Cart drawer [CRO: goal-gradient free-shipping bar + gap-closer upsell] ---------------- */
  const drawer = $("#drawer"), scrim = $("#scrim");
  function openCart() { drawer.classList.add("is-on"); scrim.classList.add("is-on"); drawer.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden"; $("#drawerClose").focus(); }
  function closeCart() { drawer.classList.remove("is-on"); scrim.classList.remove("is-on"); drawer.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; }
  $("#cartBtn").addEventListener("click", openCart);
  $("#mbarCart").addEventListener("click", openCart);
  $("#drawerClose").addEventListener("click", closeCart);
  scrim.addEventListener("click", closeCart);
  document.addEventListener("keydown", e => { if (e.key === "Escape") { closeCart(); closeNav(); } });

  function upsellCandidates() {
    const inCart = new Set(cart.map(l => l.id));
    const gap = FS.FREE_SHIPPING - subtotal();
    const pool = FS.products.filter(p => !inCart.has(p.id) && !p.gc);
    if (gap > 0) {
      // Cheapest items that close the gap first, otherwise the smallest add-ons
      const closers = pool.filter(p => p.price >= gap).sort((a, b) => a.price - b.price || a.rank - b.rank);
      const smalls = pool.filter(p => p.mini).sort((a, b) => a.price - b.price);
      return { title: `Lisää ${eur(gap)} – ja toimitus on ilmainen`, list: [...closers.slice(0, 2), ...smalls].filter((p, i, a) => a.indexOf(p) === i).slice(0, 3) };
    }
    // Over the threshold: cross-sell complementary style
    const styles = new Set(cart.map(l => P[l.id].style));
    const comp = pool.filter(p => !p.mini && !p.bundle && !styles.has(p.style)).sort((a, b) => a.rank - b.rank);
    return { title: "Usein ostetaan yhdessä", list: (comp.length ? comp : pool.filter(p => !p.bundle).sort((a, b) => a.rank - b.rank)).slice(0, 2) };
  }

  function renderCart() {
    const n = count(), sub = subtotal(), gap = FS.FREE_SHIPPING - sub;
    $("#cartCount").textContent = n ? n : "";
    $("#mbarCart").textContent = n ? `Ostoskori (${n}) · ${eur(sub)}` : "Ostoskori";
    const ship = $("#ship");
    ship.classList.toggle("done", gap <= 0);
    $("#shipMsg").innerHTML = !n ? `Ilmainen toimitus yli <b>${eur(FS.FREE_SHIPPING)}</b> tilauksiin` : gap > 0 ? `Vielä <b>${eur(gap)}</b> ilmaiseen toimitukseen` : "✓ Sinulla on ilmainen toimitus";
    $("#shipBar").style.width = Math.min(100, (sub / FS.FREE_SHIPPING) * 100) + "%";

    const body = $("#drawerBody"), foot = $("#drawerFoot");
    if (!n) {
      body.innerHTML = `<div class="empty"><h3>Ostoskorisi on tyhjä</h3><p>Ei hätää – kolme kysymystä ja löydät juomasi.</p><a href="#loyda" class="btn btn-dark" data-close>Löydä juomasi</a></div>`;
      foot.innerHTML = "";
      return;
    }
    const u = upsellCandidates();
    body.innerHTML = cart.map(l => {
      const p = P[l.id];
      return `<div class="line"><img src="${FS.img(p)}" alt="">
        <div><b>${p.brand} – ${p.name}</b><small>${p.type}</small>
          <div class="qty"><button data-qty="${p.id}" data-d="-1" aria-label="Vähennä">−</button><span>${l.q}</span><button data-qty="${p.id}" data-d="1" aria-label="Lisää">+</button></div></div>
        <div class="lp">${eur(p.price * l.q)}${p.reg ? `<s>${eur(p.reg * l.q)}</s>` : ""}</div></div>`;
    }).join("") + (u.list.length ? `<div class="upsell"><h4>${u.title}</h4>${u.list.map(p => `
        <div class="upsell-item"><img src="${FS.img(p)}" alt=""><div><b>${p.brand} – ${p.name}</b><small>${p.type}</small></div>
        <button class="btn btn-dark btn-sm" data-add="${p.id}" data-silent>+ ${eur(p.price)}</button></div>`).join("")}</div>` : "");
    const sv = savings();
    foot.innerHTML = `
      <div class="sum"><span>Välisumma</span><span>${eur(sub)}</span></div>
      ${sv ? `<div class="sum"><span>Säästät</span><span class="ok">−${eur(sv)}</span></div>` : ""}
      <div class="sum"><span>Toimitus</span><span class="${gap <= 0 ? "ok" : ""}">${gap <= 0 ? "Ilmainen" : "Lasketaan kassalla"}</span></div>
      <div class="sum total"><span>Yhteensä</span><span>${eur(sub)}</span></div>
      <button class="btn btn-dark btn-block" id="checkout">Siirry kassalle</button>
      <div class="reassure"><span>🔒 Turvallinen maksu</span><span>🇫🇮 Kotimainen kauppa</span><span>🚚 Nopea toimitus</span></div>`;
  }
  drawer.addEventListener("click", e => {
    const q = e.target.closest("[data-qty]");
    if (q) { const id = +q.dataset.qty; const l = cart.find(x => x.id === id); setQty(id, l.q + +q.dataset.d); }
    if (e.target.closest("[data-close]")) closeCart();
    if (e.target.closest("#checkout")) checkout();
  });
  function checkout() {
    track("begin_checkout", { value: subtotal(), items: cart });
    // Concept: hand the basket to the live WooCommerce store. A production build would use the
    // Store API (POST /wp-json/wc/store/v1/cart/add-item) on the same domain.
    const first = cart[0];
    const url = `${FS.SHOP}?add-to-cart=${first.id}&quantity=${first.q}`;
    const b = $("#checkout"); b.textContent = "Siirrytään Free Spiritin kassalle…";
    setTimeout(() => { window.open(url, "_blank", "noopener"); b.textContent = "Siirry kassalle"; }, 500);
  }
  renderCart();

  /* ---------------- Global add-to-cart delegation ---------------- */
  document.addEventListener("click", e => {
    const a = e.target.closest("[data-add]");
    if (a) {
      e.preventDefault(); e.stopPropagation();
      add(a.dataset.add, 1, { silent: a.hasAttribute("data-silent") });
      if (a.classList.contains("quick-add")) { a.classList.add("added"); a.innerHTML = `<svg><use href="#i-check"/></svg><span class="ql">Lisätty</span>`; setTimeout(() => { a.classList.remove("added"); a.innerHTML = `<svg><use href="#i-plus"/></svg><span class="ql">Lisää</span>`; }, 1600); }
      return;
    }
    const r = e.target.closest("[data-recipe]");
    if (r) { FS.cocktails[+r.dataset.recipe].items.forEach(id => add(id, 1, { silent: true })); openCart(); }
  }, true);

  /* ---------------- Toast [CRO: endowment — show the bottle + progress to free shipping] ---------------- */
  let tt;
  function toast(p) {
    const gap = FS.FREE_SHIPPING - subtotal();
    const t = $("#toast");
    t.innerHTML = `<img src="${FS.img(p)}" alt=""><div><b>Lisätty koriin</b><small>${gap > 0 ? `Vielä ${eur(gap)} ilmaiseen toimitukseen` : "✓ Ilmainen toimitus"}</small></div><button type="button">Näytä kori</button>`;
    t.classList.add("is-on");
    $("button", t).onclick = () => { t.classList.remove("is-on"); openCart(); };
    clearTimeout(tt); tt = setTimeout(() => t.classList.remove("is-on"), 3600);
  }

  /* ---------------- Press marquee ---------------- */
  const press = [["Helsingin Sanomat", 0], ["MTV Uutiset", 1], ["Ilta-Sanomat", 1], ["HBL", 0], ["Talouselämä", 0], ["Iltalehti", 1], ["Gloria", 0], ["SVT", 1], ["Radio Helsinki", 1], ["Helsingin Uutiset", 0]];
  const pressHTML = press.map(([n, s]) => `<span class="${s ? "sans" : ""}">${n}</span>`).join("");
  $("#press").innerHTML = pressHTML + pressHTML;

  /* ---------------- Header: hide on scroll down, show on up (Nike) ---------------- */
  const header = $(".header"); let lastY = scrollY;
  const mbar = $("#mbar");
  addEventListener("scroll", () => {
    const y = scrollY;
    header.classList.toggle("is-scrolled", y > 10);
    header.classList.toggle("is-hidden", y > 400 && y > lastY && !$("#mega").classList.contains("is-open"));
    mbar.classList.toggle("is-on", y > innerHeight * 0.8);
    lastY = y;
  }, { passive: true });

  /* ---------------- Mega menu ---------------- */
  const mega = $("#mega"), megaBtn = $(".has-mega button");
  let mt;
  const openMega = () => { clearTimeout(mt); mega.classList.add("is-open"); megaBtn.setAttribute("aria-expanded", "true"); megaBtn.parentElement.classList.add("is-open"); };
  const closeMega = () => { mt = setTimeout(() => { mega.classList.remove("is-open"); megaBtn.setAttribute("aria-expanded", "false"); megaBtn.parentElement.classList.remove("is-open"); }, 120); };
  megaBtn.addEventListener("mouseenter", openMega); megaBtn.addEventListener("mouseleave", closeMega);
  mega.addEventListener("mouseenter", openMega); mega.addEventListener("mouseleave", closeMega);
  megaBtn.addEventListener("click", () => mega.classList.contains("is-open") ? closeMega() : openMega());

  /* ---------------- Mobile nav ---------------- */
  const mnav = $("#mnav");
  const closeNav = () => { mnav.classList.remove("is-on"); mnav.setAttribute("aria-hidden", "true"); };
  $("#menuBtn").addEventListener("click", () => { mnav.classList.add("is-on"); mnav.setAttribute("aria-hidden", "false"); });
  $("#mnavClose").addEventListener("click", closeNav);
  $$("a", mnav).forEach(a => a.addEventListener("click", closeNav));

  /* ---------------- Announcement rotator ---------------- */
  const ann = $$(".announce-item"); let ai = 0;
  setInterval(() => { ann[ai].classList.remove("is-on"); ai = (ai + 1) % ann.length; ann[ai].classList.add("is-on"); }, 4200);

  /* ---------------- Club form ---------------- */
  $("#clubForm").addEventListener("submit", e => {
    e.preventDefault();
    const v = $("#clubEmail").value.trim();
    $("#clubMsg").textContent = /\S+@\S+\.\S+/.test(v) ? "Tervetuloa 0% Clubiin! (Demo – osoitetta ei tallennettu.)" : "Tarkista sähköpostiosoite.";
    if (/\S+@\S+\.\S+/.test(v)) track("sign_up", {});
  });

  /* ---------------- Reveal on scroll + hero intro ---------------- */
  requestAnimationFrame(() => $("#hero").classList.add("is-in"));
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } }), { rootMargin: "0px 0px -10% 0px" });
  $$(".reveal").forEach(el => io.observe(el));

  /* ---------------- Analytics hook (wire to GA4 / Meta pixel) ---------------- */
  function track(ev, data) { (window.dataLayer = window.dataLayer || []).push({ event: ev, ...data }); }
})();
