/* Free Spirit concept — interactions (bilingual FI / EN)
   Conversion mechanics are annotated with [CRO] comments.
   One script for every page: each block runs only if its elements are on the page. */
(() => {
  "use strict";
  FS.renderBottom(); // footer, cart drawer, mobile nav, toast (js/layout.js)
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const P = FS.byId;

  /* ================= Language ================= */
  const LKEY = "fs_lang";
  let lang = (() => {
    try { const s = localStorage.getItem(LKEY); if (s === "fi" || s === "en") return s; } catch {}
    return (navigator.language || "fi").toLowerCase().startsWith("fi") ? "fi" : "en";
  })();
  const t = (k, ...a) => {
    let s = (FS.UI[lang] && FS.UI[lang][k]) ?? FS.UI.fi[k] ?? k;
    return typeof s === "string" ? s.replace(/\{(\d)\}/g, (_, i) => a[i]) : s;
  };
  const eur = n => {
    const v = (Math.round(n * 100) / 100).toLocaleString(lang === "en" ? "en-IE" : "fi-FI", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
    return lang === "en" ? "€" + v : v + " €";
  };
  // Localised product fields
  const L = (p, f) => (lang === "en" && FS.EN_P[p.id] && FS.EN_P[p.id][f] != null) ? FS.EN_P[p.id][f] : p[f];

  /* Static text: Finnish lives in the HTML; English is looked up by the Finnish innerHTML. */
  const DYN = ["railBest", "cocktailGrid", "giftGrid", "bundles", "chips", "grid", "quiz", "countdown", "xmasBadge", "drawerBody", "drawerFoot", "shipMsg", "toast", "press", "cartCount", "mbarCart", "langSwitch", "langSwitchM"];
  const norm = s => s.replace(/\s+/g, " ").trim();
  const textNodes = [], attrNodes = [];
  (function collect(el) {
    if (el.nodeType !== 1 || /^(SCRIPT|STYLE|svg)$/i.test(el.tagName) || DYN.includes(el.id)) return;
    for (const a of ["placeholder", "aria-label", "alt"]) {
      const v = el.getAttribute(a);
      if (v && FS.EN.attr[v]) attrNodes.push([el, a, v]);
    }
    const own = [...el.childNodes].some(n => n.nodeType === 3 && n.nodeValue.trim());
    if (own) { const k = norm(el.innerHTML); if (FS.EN.text[k] != null) textNodes.push([el, el.innerHTML, k]); return; }
    [...el.children].forEach(collect);
  })(document.body);
  const PAGE = document.body.dataset.page || "home";
  const fiTitle = document.title, metaDesc = $('meta[name="description"]'), fiDesc = metaDesc && metaDesc.content;
  const enMeta = FS.EN.meta[PAGE] || FS.EN.meta.home;

  function applyStatic() {
    const en = lang === "en";
    document.documentElement.lang = lang;
    document.title = en ? enMeta.title : fiTitle;
    if (metaDesc) metaDesc.content = en ? enMeta.desc : fiDesc;
    textNodes.forEach(([el, fi, k]) => { el.innerHTML = en ? FS.EN.text[k] : fi; });
    attrNodes.forEach(([el, a, fi]) => el.setAttribute(a, en ? FS.EN.attr[fi] : fi));
    $$(".lang button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  }
  function setLang(l) {
    if (l === lang) return;
    lang = l; try { localStorage.setItem(LKEY, l); } catch {}
    renderAll(); track("language", { lang: l });
  }
  document.addEventListener("click", e => { const b = e.target.closest(".lang [data-lang]"); if (b) setLang(b.dataset.lang); });

  /* ================= Cart state (persisted) ================= */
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

  /* ================= Product card ================= */
  const fullName = p => `${L(p, "brand")} – ${L(p, "name")}`;
  function badgeHTML(p) {
    const b = [];
    if (p.reg) b.push(`<span class="badge badge-sale">−${Math.round((1 - p.price / p.reg) * 100)}${lang === "en" ? "" : " "}%</span>`);
    return b.join("");
  }
  function card(p) {
    const flagTxt = L(p, "flag");
    const flag = p.reg ? `<p class="pcard-flag">${t("sale")}</p>` : flagTxt ? `<p class="pcard-flag neutral">${flagTxt}</p>`
      : p.rank <= 3 ? `<p class="pcard-flag neutral">${t("bestseller")}</p>` : "";
    return `<article class="pcard">
      <div class="pcard-top">
      <a class="pcard-media" href="${FS.url(p)}" aria-label="${fullName(p)}">
        <div class="pcard-badges">${badgeHTML(p)}</div>
        <img src="${FS.img(p)}" alt="${fullName(p)}" loading="lazy" width="800" height="800">
      </a>
      <button class="quick-add" data-add="${p.id}" aria-label="${t("addTo", fullName(p))}"><svg><use href="#i-plus"/></svg><span class="ql">${t("add")}</span></button>
      </div>
      <div class="pcard-body">
        ${flag}
        <h3 class="pcard-name">${fullName(p)}</h3>
        <p class="pcard-type">${L(p, "type")}</p>
        <div class="price">${eur(p.price)}${p.reg ? ` <s>${eur(p.reg)}</s>` : ""}</div>
      </div>
    </article>`;
  }

  /* ================= Bestseller rail ================= */
  const shoppable = FS.products.filter(p => !p.mini && !p.gc && !p.bundle);
  const best = [...shoppable].sort((a, b) => a.rank - b.rank).slice(0, 10);
  const mom = m => lang === "en" ? FS.EN_MOMENTS[m.key] : m;
  const railBest = $("#railBest");
  function renderRails() { if (railBest) { ($(".ticker-track", railBest) || railBest).innerHTML = best.map(card).join(""); railState(); } }
  $$("[data-rail]").forEach(btn => btn.addEventListener("click", () => {
    const r = document.getElementById(btn.dataset.rail);
    if (r._ticker) r._ticker.hold(3500); // a moving rail waits while the arrow scroll runs
    r.scrollBy({ left: +btn.dataset.dir * r.clientWidth * 0.8, behavior: "smooth" });
  }));
  function railState() {
    $$(".rail").forEach(r => {
      const prev = $(`[data-rail="${r.id}"][data-dir="-1"]`), next = $(`[data-rail="${r.id}"][data-dir="1"]`);
      if (!prev || r.hasAttribute("data-ticker")) return; // a looping rail has no ends
      prev.disabled = r.scrollLeft < 8;
      next.disabled = r.scrollLeft + r.clientWidth > r.scrollWidth - 8;
    });
  }
  $$(".rail").forEach(r => r.addEventListener("scroll", railState, { passive: true }));

  /* ================= Cocktails page ================= */
  const cocktailGrid = $("#cocktailGrid");
  function renderCocktails() {
    if (!cocktailGrid) return;
    cocktailGrid.innerHTML = FS.cocktails.map((c, i) => {
      const total = c.items.reduce((s, id) => s + P[id].price, 0);
      const tx = lang === "en" ? FS.EN_COCKTAILS[i] : c;
      return `<article class="cocktail">
        <img src="assets/c/${c.img}.webp" alt="${tx.name}" loading="lazy">
        <div class="cocktail-body">
          <h3>${tx.name}</h3><p>${tx.desc}</p>
          <div class="row"><span>${t("ingredients", eur(total))}</span><button class="btn btn-dark btn-sm" data-recipe="${i}">${t("buyIngredients")}</button></div>
        </div></article>`;
    }).join("");
  }

  /* ================= Bundles [CRO: anchoring + decoy, middle option featured] ================= */
  const bundleDefs = [
    { id: 6906, tag: "Säästä 5 €", perks: ["2 pulloa kuohuvaa", "Juhliin"] },
    { id: 9114, tag: "Suosituin", featured: true, perks: ["Valmis spritz-ilta", "Ilmainen toimitus"] },
    { id: 7268, tag: "3 pulloa", perks: ["Kolme punaviiniä", "Ruoan kanssa"] }
  ];
  const bundlesEl = $("#bundles");
  function renderBundles() {
    if (!bundlesEl) return;
    bundlesEl.innerHTML = bundleDefs.map(d => {
      const p = P[d.id], x = lang === "en" ? FS.EN_BUNDLE_PERKS[d.id] : d;
      const title = p.brand === "Free Spirit" ? L(p, "name") : `${L(p, "brand")} ${L(p, "name")}`;
      return `<article class="bundle ${d.featured ? "featured" : ""}">
        <span class="badge ${d.featured ? "badge-aqua" : ""} bundle-tag">${x.tag}</span>
        <img src="${FS.img(p)}" alt="${title}" loading="lazy">
        <div class="bundle-body">
          <h3>${title}</h3>
          <ul>${x.perks.map(v => `<li>${v}</li>`).join("")}</ul>
          <div class="price">${eur(p.price)}${p.reg ? ` <s>${eur(p.reg)}</s>` : ""}</div>
          <button class="btn ${d.featured ? "btn-aqua" : "btn-dark"} btn-block" data-add="${p.id}">${t("addToBag")}</button>
        </div></article>`;
    }).join("");
  }

  /* ================= Gift packs (gifts page) ================= */
  const giftGrid = $("#giftGrid");
  const giftIds = [8293, 8523, 6906, 9114, 7428, 7268, 6071, 7048];
  function renderGiftGrid() { if (giftGrid) giftGrid.innerHTML = giftIds.map(id => card(P[id])).join(""); }

  /* ================= Catalogue (shop page): filter chips + search, state in the URL ================= */
  const filters = [
    { k: "all", label: () => t("all"), fn: () => true },
    { k: "kuohuviinit", label: () => t("fSparkling"), fn: p => p.cat === "kuohuviinit" },
    { k: "viinit", label: () => t("fWine"), fn: p => p.cat === "viinit" },
    { k: "spiritit", label: () => t("fSpirits"), fn: p => p.cat === "spiritit" },
    { k: "sale", label: () => t("fSale"), fn: p => !!p.reg },
    ...FS.moments.map(m => ({ k: "m-" + m.key, label: () => mom(m).title, fn: p => p.moment.includes(m.key), hidden: true }))
  ];
  const catalogue = FS.products.filter(p => !p.mini && !p.gc);
  const params = new URLSearchParams(location.search);
  let activeFilter = filters.some(f => f.k === params.get("f")) ? params.get("f") : "all";
  let query = params.get("q") || "";
  const chipsEl = $("#chips"), gridEl = $("#grid"), searchInput = $("#searchInput");
  if (query && searchInput) searchInput.value = query;
  function renderChips() {
    if (!chipsEl) return;
    chipsEl.innerHTML = filters.filter(f => !f.hidden || f.k === activeFilter).map(f => {
      const n = catalogue.filter(f.fn).length;
      return `<button class="chip" data-filter="${f.k}" aria-pressed="${f.k === activeFilter}">${f.label()}<span class="n">${n}</span></button>`;
    }).join("");
  }
  const esc = s => s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  function renderGrid() {
    if (!gridEl) return;
    const f = filters.find(x => x.k === activeFilter);
    const q = query.trim().toLowerCase();
    const hay = p => `${p.brand} ${p.name} ${p.type} ${p.note || ""} ${L(p, "type")} ${L(p, "note") || ""} ${L(p, "name")}`.toLowerCase();
    const list = catalogue.filter(f.fn).filter(p => !q || hay(p).includes(q)).sort((a, b) => a.rank - b.rank);
    gridEl.innerHTML = list.length ? list.map(card).join("") :
      `<p style="grid-column:1/-1;color:var(--muted)">${t("noHits", esc(q))} <a class="link-u" href="loyda.html">${t("tryFinder")}</a></p>`;
  }
  function syncURL() {
    const u = new URL(location.href);
    activeFilter === "all" ? u.searchParams.delete("f") : u.searchParams.set("f", activeFilter);
    query ? u.searchParams.set("q", query) : u.searchParams.delete("q");
    try { history.replaceState(null, "", u); } catch {} // file:// previews can refuse it
  }
  if (chipsEl) chipsEl.addEventListener("click", e => {
    const b = e.target.closest("[data-filter]"); if (!b) return;
    activeFilter = b.dataset.filter; renderChips(); renderGrid(); syncURL();
    track("filter", { filter: activeFilter });
  });
  if (searchInput) {
    // On the shop page search filters live; anywhere else Enter opens the shop with the query.
    searchInput.addEventListener("input", e => {
      if (!gridEl) return;
      query = e.target.value; activeFilter = "all"; renderChips(); renderGrid(); syncURL();
    });
    searchInput.addEventListener("keydown", e => {
      if (e.key !== "Enter" || gridEl) return;
      const q = searchInput.value.trim();
      location.href = "juomat.html" + (q ? "?q=" + encodeURIComponent(q) : "");
    });
  }

  /* ================= Drink finder [CRO: commitment & consistency, reduces choice overload] =================
     Photos for moments, colour swatches for taste, bottles for style: answers you can see, not read. */
  const QIMG = {
    moment: { dinner: "assets/dinner.webp", celebrate: "assets/toast.webp", sauna: "assets/sauna.webp", party: "assets/friends.webp", gift: "assets/gift.webp", self: "assets/moody-negroni.webp" },
    style: { bubbles: "assets/p/7048.webp", wine: "assets/p/6975.webp", cocktail: "assets/c/negroni.webp", any: "assets/p/bundle.webp" }
  };
  const SWATCH = { dry: "#f4edcf", fresh: "#d7f0e3", fruity: "#f6d3dc", full: "#e5cfb6", bitter: "#fbd6b5", any: "#e6f7f7" };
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
    if (!quiz) return;
    const Q = FS.QUIZ[lang];
    const dots = `<div class="f-steps" aria-hidden="true">${Q.map((_, i) => `<i class="${i < step ? "done" : i === step ? "cur" : ""}"></i>`).join("")}<span>${step < Q.length ? t("qOf", step + 1, Q.length) : t("done")}</span></div>`;
    const back = step ? `<button class="f-back" data-back>${t("back")}</button>` : "<span></span>";
    if (step < Q.length) {
      const q = Q[step];
      const opt = ([v, e, ti, sub]) => {
        const media = q.key === "taste"
          ? `<div class="fopt-sw" style="background:${SWATCH[v]}"><span aria-hidden="true">${e}</span></div>`
          : `<img class="fopt-img" src="${QIMG[q.key][v]}" alt="" loading="lazy">`;
        return `<button class="fopt ${ans[q.key] === v ? "sel" : ""}" data-v="${v}">${media}<span class="fopt-body"><b>${ti}</b><small>${sub}</small></span></button>`;
      };
      quiz.innerHTML = `<div class="f-top">${dots}${back}</div>
        <h2 class="display d-l f-q">${q.label}</h2>
        <div class="fopts" data-n="${q.opts.length}">${q.opts.map(opt).join("")}</div>`;
      return;
    }
    const picks = catalogue.map(p => ({ p, s: score(p) })).sort((a, b) => b.s - a.s).slice(0, 3).map(x => x.p);
    const total = picks.reduce((s, p) => s + p.price, 0);
    quiz.innerHTML = `<div class="f-top">${dots}<button class="f-back" data-restart>${t("restart")}</button></div>
      <div class="f-res-head"><h2 class="display d-l f-q" style="margin:0">${t("yourThree")}</h2></div>
      <div class="f-res">${picks.map(card).join("")}</div>
      <div class="f-total">
        <p>${t("setTotal", picks.length)}<strong>${eur(total)}</strong><span class="${total >= FS.FREE_SHIPPING ? "ship-ok" : ""}">${total >= FS.FREE_SHIPPING ? t("setFree") : t("setGap", eur(FS.FREE_SHIPPING - total))}</span></p>
        <div class="f-actions"><a class="btn btn-line" href="juomat.html">${t("browse")}</a><button class="btn btn-dark" data-add-set="${picks.map(p => p.id).join(",")}">${t("addAll")}</button></div>
      </div>`;
  }
  if (quiz) quiz.addEventListener("click", e => {
    const o = e.target.closest(".fopt");
    if (o) {
      ans[FS.QUIZ[lang][step].key] = o.dataset.v; o.classList.add("sel");
      setTimeout(() => {
        step++; renderQuiz();
        quiz.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
        if (step === FS.QUIZ[lang].length) track("quiz_complete", ans);
      }, 180);
      return;
    }
    if (e.target.closest("[data-back]")) { step = Math.max(0, step - 1); renderQuiz(); }
    if (e.target.closest("[data-restart]")) { step = 0; Object.keys(ans).forEach(k => delete ans[k]); renderQuiz(); }
  });

  /* ================= Gifts [CRO: honest urgency — real Christmas date + real 12 h e-gift card] ================= */
  let gcSel = 6787;
  $$(".gc").forEach(b => b.addEventListener("click", () => {
    $$(".gc").forEach(x => x.setAttribute("aria-pressed", "false"));
    b.setAttribute("aria-pressed", "true"); gcSel = +b.dataset.gc;
  }));
  const giftAdd = $("#giftAdd"); if (giftAdd) giftAdd.addEventListener("click", () => add(gcSel));
  const countdown = $("#countdown"), xmasBadge = $("#xmasBadge");
  function tick() {
    const target = new Date(FS.XMAS_LAST_ORDER || FS.CHRISTMAS).getTime();
    let d = Math.max(0, target - Date.now());
    const days = Math.floor(d / 864e5); d -= days * 864e5;
    const hrs = Math.floor(d / 36e5); d -= hrs * 36e5;
    const min = Math.floor(d / 6e4);
    if (xmasBadge) xmasBadge.textContent = days > 0 && days < 45 ? t("daysToXmas", days) : "";
    if (!countdown) return;
    countdown.innerHTML = `<p class="cd-k">${FS.XMAS_LAST_ORDER ? t("toLast") : t("toXmas")}</p><div class="cd-row">` +
      [[days, t("days")], [hrs, t("hours")], [min, t("min")]].map(([n, l]) => `<div class="cd-u"><strong>${String(n).padStart(2, "0")}</strong><span>${l}</span></div>`).join("") + `</div>`;
  }
  setInterval(tick, 30000);

  /* ================= Cart drawer [CRO: goal-gradient free-shipping bar + gap-closer upsell] ================= */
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
      return { title: t("upGap", eur(gap)), list: [...closers.slice(0, 2), ...smalls].filter((p, i, a) => a.indexOf(p) === i).slice(0, 3) };
    }
    // Over the threshold: cross-sell a complementary style
    const styles = new Set(cart.map(l => P[l.id].style));
    const comp = pool.filter(p => !p.mini && !p.bundle && !styles.has(p.style)).sort((a, b) => a.rank - b.rank);
    return { title: t("upCross"), list: (comp.length ? comp : pool.filter(p => !p.bundle).sort((a, b) => a.rank - b.rank)).slice(0, 2) };
  }

  function renderCart() {
    const n = count(), sub = subtotal(), gap = FS.FREE_SHIPPING - sub;
    $("#cartCount").textContent = n ? n : "";
    $("#mbarCart").textContent = n ? t("bagN", n, eur(sub)) : t("bag");
    $("#ship").classList.toggle("done", gap <= 0);
    $("#shipMsg").innerHTML = !n ? t("shipIdle", eur(FS.FREE_SHIPPING)) : gap > 0 ? t("shipGap", eur(gap)) : t("shipDone");
    $("#shipBar").style.width = Math.min(100, (sub / FS.FREE_SHIPPING) * 100) + "%";

    const body = $("#drawerBody"), foot = $("#drawerFoot");
    if (!n) {
      body.innerHTML = `<div class="empty"><h3>${t("emptyH")}</h3><p>${t("emptyP")}</p><a href="loyda.html" class="btn btn-dark">${t("findDrink")}</a></div>`;
      foot.innerHTML = "";
      return;
    }
    const u = upsellCandidates();
    body.innerHTML = cart.map(l => {
      const p = P[l.id];
      return `<div class="line"><img src="${FS.img(p)}" alt="">
        <div><b>${fullName(p)}</b><small>${L(p, "type")}</small>
          <div class="qty"><button data-qty="${p.id}" data-d="-1" aria-label="${t("minus")}">−</button><span>${l.q}</span><button data-qty="${p.id}" data-d="1" aria-label="${t("plus")}">+</button></div></div>
        <div class="lp">${eur(p.price * l.q)}${p.reg ? `<s>${eur(p.reg * l.q)}</s>` : ""}</div></div>`;
    }).join("") + (u.list.length ? `<div class="upsell"><h4>${u.title}</h4>${u.list.map(p => `
        <div class="upsell-item"><img src="${FS.img(p)}" alt=""><div><b>${fullName(p)}</b><small>${L(p, "type")}</small></div>
        <button class="btn btn-dark btn-sm" data-add="${p.id}" data-silent>+ ${eur(p.price)}</button></div>`).join("")}</div>` : "");
    const sv = savings();
    foot.innerHTML = `
      <div class="sum"><span>${t("subtotal")}</span><span>${eur(sub)}</span></div>
      ${sv ? `<div class="sum"><span>${t("youSave")}</span><span class="ok">−${eur(sv)}</span></div>` : ""}
      <div class="sum"><span>${t("shipping")}</span><span class="${gap <= 0 ? "ok" : ""}">${gap <= 0 ? t("free") : t("atCheckout")}</span></div>
      <div class="sum total"><span>${t("total")}</span><span>${eur(sub)}</span></div>
      <button class="btn btn-dark btn-block" id="checkout">${t("checkout")}</button>
      <div class="reassure"><span>${t("secure")}</span><span>${t("local")}</span><span>${t("fast")}</span></div>`;
  }
  drawer.addEventListener("click", e => {
    const q = e.target.closest("[data-qty]");
    if (q) { const id = +q.dataset.qty; const l = cart.find(x => x.id === id); setQty(id, l.q + +q.dataset.d); }
    if (e.target.closest("[data-close]")) closeCart();
    if (e.target.closest("#checkout")) checkout();
  });
  function checkout() {
    track("begin_checkout", { value: subtotal(), items: cart });
    const b = $("#checkout");
    if (!FS.SHOP || FS.SHOP === "#") { // de-branded demo: no hand-off
      b.textContent = t("demoCheckout"); setTimeout(() => { b.textContent = t("checkout"); }, 2600); return;
    }
    // Concept: hand the basket to the live WooCommerce store. A production build would use the
    // Store API (POST /wp-json/wc/store/v1/cart/add-item) on the same domain.
    const first = cart[0];
    const url = `${FS.SHOP}?add-to-cart=${first.id}&quantity=${first.q}`;
    b.textContent = t("checkingOut");
    setTimeout(() => { window.open(url, "_blank", "noopener"); b.textContent = t("checkout"); }, 500);
  }

  /* ================= Global add-to-cart delegation ================= */
  document.addEventListener("click", e => {
    const set = e.target.closest("[data-add-set]");
    if (set) {
      e.preventDefault();
      set.dataset.addSet.split(",").forEach(id => add(id, 1, { silent: true }));
      set.textContent = t("addedAll"); openCart(); return;
    }
    const a = e.target.closest("[data-add]");
    if (a) {
      e.preventDefault(); e.stopPropagation();
      add(a.dataset.add, 1, { silent: a.hasAttribute("data-silent") });
      if (a.classList.contains("quick-add")) {
        a.classList.add("added"); a.innerHTML = `<svg><use href="#i-check"/></svg><span class="ql">${t("added")}</span>`;
        setTimeout(() => { a.classList.remove("added"); a.innerHTML = `<svg><use href="#i-plus"/></svg><span class="ql">${t("add")}</span>`; }, 1600);
      }
      return;
    }
    const r = e.target.closest("[data-recipe]");
    if (r) { FS.cocktails[+r.dataset.recipe].items.forEach(id => add(id, 1, { silent: true })); openCart(); }
  }, true);

  /* ================= Toast [CRO: endowment — show the bottle + progress to free shipping] ================= */
  let tt;
  function toast(p) {
    const gap = FS.FREE_SHIPPING - subtotal();
    const el = $("#toast");
    el.innerHTML = `<img src="${FS.img(p)}" alt=""><div><b>${t("toastAdded")}</b><small>${gap > 0 ? t("toastGap", eur(gap)) : t("toastFree")}</small></div><button type="button">${t("showBag")}</button>`;
    el.classList.add("is-on");
    $("button", el).onclick = () => { el.classList.remove("is-on"); openCart(); };
    clearTimeout(tt); tt = setTimeout(() => el.classList.remove("is-on"), 3600);
  }

  /* ================= Press ================= */
  const pressEl = $("#press");
  if (pressEl) {
    const press = [["Helsingin Sanomat", 0], ["MTV Uutiset", 1], ["Ilta-Sanomat", 1], ["HBL", 0], ["Talouselämä", 0], ["Iltalehti", 1], ["Gloria", 0], ["SVT", 1], ["Radio Helsinki", 1], ["Helsingin Uutiset", 0]];
    pressEl.innerHTML = press.map(([n, s]) => `<li class="${s ? "sans" : ""}">${n}</li>`).join("");
  }

  /* ================= Ticker: one line that drifts slowly (data-dir="right": left to right); drag, swipe or wheel it by hand =================
     The list is cloned (hidden from screen readers) so it loops without a gap. It pauses while the
     pointer is on it and for a moment after a hand scroll; no autoplay with reduced motion. */
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const tickers = $$("[data-ticker]").map(box => {
    const track = $(".ticker-track", box), speed = +box.dataset.speed || 24, dir = box.dataset.dir === "right" ? -1 : 1; // "right": items travel left to right
    let setW = 0, pos = 0, last = 0, hold = 0, hover = false, visible = true, drag = null;
    const live = box.hasAttribute("data-live");
    function build() {
      $$("[data-clone]", track).forEach(n => n.remove());
      const items = [...track.children];
      setW = track.scrollWidth;
      if (!setW) return;
      const copies = Math.max(1, Math.ceil(box.clientWidth / setW)) + 1;
      for (let c = 0; c < copies; c++) items.forEach(n => {
        const k = n.cloneNode(true); k.dataset.clone = ""; k.setAttribute("aria-hidden", "true");
        // data-live (product rail): copies stay clickable, but are skipped by keyboard and screen readers
        if (live) k.querySelectorAll("a, button").forEach(x => { x.tabIndex = -1; }); else k.inert = true;
        track.appendChild(k);
      });
      pos = box.scrollLeft = dir < 0 && !box.scrollLeft ? setW : Math.min(box.scrollLeft, setW);
    }
    const wrap = () => { if (setW) { if (pos >= setW) pos -= setW; else if (pos < 0) pos += setW; } };
    function frame(ts) {
      const dt = last ? Math.min(64, ts - last) : 0; last = ts;
      if (Math.abs(box.scrollLeft - Math.round(pos)) > 2) { pos = box.scrollLeft; hold = ts + 2500; } // the user scrolled
      const run = !reduceMotion && visible && !hover && !drag && ts > hold && !document.hidden;
      if (run) pos += dir * speed * dt / 1000;
      if (run || pos >= setW || pos < 0) { wrap(); box.scrollLeft = pos; } // leave the box alone while the user scrolls it
      requestAnimationFrame(frame);
    }
    box.addEventListener("mouseenter", () => { hover = true; });
    box.addEventListener("mouseleave", () => { hover = false; });
    box.addEventListener("wheel", () => { hold = performance.now() + 2500; }, { passive: true });
    box.addEventListener("touchstart", () => { hold = performance.now() + 4000; }, { passive: true });
    // Mouse drag to scroll (touch scrolls natively)
    box.addEventListener("pointerdown", e => { if (e.pointerType === "mouse" && e.button === 0) drag = { x: e.clientX, start: pos, moved: false }; });
    addEventListener("pointermove", e => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      if (Math.abs(dx) > 4) { drag.moved = true; box.classList.add("is-drag"); }
      pos = drag.start - dx; wrap(); box.scrollLeft = pos;
    });
    addEventListener("pointerup", () => { if (!drag) return; hold = performance.now() + 1500; setTimeout(() => box.classList.remove("is-drag"), 0); drag = null; });
    box.addEventListener("click", e => { if (box.classList.contains("is-drag")) e.preventDefault(); }, true);
    box.addEventListener("dragstart", e => e.preventDefault()); // links and images would start a native drag
    new IntersectionObserver(([en]) => { visible = en.isIntersecting; }).observe(box);
    addEventListener("resize", build);
    build(); requestAnimationFrame(frame);
    box._ticker = { hold: ms => { hold = performance.now() + ms; } };
    return { build };
  });

  /* ================= Header: hide on scroll down, show on up (Nike) ================= */
  const header = $(".header"); let lastY = scrollY;
  const mbar = $("#mbar"), mega = $("#mega");
  addEventListener("scroll", () => {
    const y = scrollY;
    header.classList.toggle("is-scrolled", y > 10);
    header.classList.toggle("is-hidden", y > 400 && y > lastY && !mega.classList.contains("is-open"));
    mbar.classList.toggle("is-on", y > innerHeight * 0.8);
    lastY = y;
  }, { passive: true });

  /* ================= Mega menu (hover or keyboard; the link itself still opens the shop) ================= */
  const megaLink = $(".has-mega > a");
  let mt;
  const openMega = () => { clearTimeout(mt); mega.classList.add("is-open"); megaLink.setAttribute("aria-expanded", "true"); megaLink.parentElement.classList.add("is-open"); };
  const closeMega = (now) => { clearTimeout(mt); mt = setTimeout(() => { mega.classList.remove("is-open"); megaLink.setAttribute("aria-expanded", "false"); megaLink.parentElement.classList.remove("is-open"); }, now === true ? 0 : 120); };
  megaLink.addEventListener("mouseenter", openMega); megaLink.addEventListener("mouseleave", closeMega);
  mega.addEventListener("mouseenter", openMega); mega.addEventListener("mouseleave", closeMega);
  megaLink.addEventListener("focus", openMega);
  mega.addEventListener("focusout", e => { if (!mega.contains(e.relatedTarget) && e.relatedTarget !== megaLink) closeMega(true); });
  megaLink.addEventListener("blur", e => { if (!mega.contains(e.relatedTarget)) closeMega(true); });

  /* ================= Mobile nav ================= */
  const mnav = $("#mnav");
  const closeNav = () => { mnav.classList.remove("is-on"); mnav.setAttribute("aria-hidden", "true"); };
  $("#menuBtn").addEventListener("click", () => { mnav.classList.add("is-on"); mnav.setAttribute("aria-hidden", "false"); });
  $("#mnavClose").addEventListener("click", closeNav);
  $$("a", mnav).forEach(a => a.addEventListener("click", closeNav));

  /* ================= Announcement rotator ================= */
  const ann = $$(".announce-item"); let ai = 0;
  setInterval(() => { ann[ai].classList.remove("is-on"); ai = (ai + 1) % ann.length; ann[ai].classList.add("is-on"); }, 4200);

  /* ================= Forms ================= */
  const clubForm = $("#clubForm");
  if (clubForm) clubForm.addEventListener("submit", e => {
    e.preventDefault();
    const ok = /\S+@\S+\.\S+/.test($("#clubEmail").value.trim());
    $("#clubMsg").textContent = ok ? t("clubOk") : t("clubBad");
    if (ok) track("sign_up", {});
  });
  /* ================= Welcome offer [reciprocity + loss aversion] =================
     Desktop: a modal after 30 s, at half the page, or when the pointer heads for the tabs.
     Phones: a small bar above the bottom buttons (no full-screen pop-up, as Google advises); tapping it opens the sheet.
     Shown once per visitor; "no thanks" rests it for 14 days; never during the cart or after joining.
     Automated browsers skip the automatic trigger so tests and screenshots stay clean; ?wl=1 forces it. */
  const wl = $("#welcome"), wlTeaser = $("#wlTeaser"), WLK = "fs_wl";
  if (wl) {
    const st = (() => { try { return JSON.parse(localStorage.getItem(WLK)) || {}; } catch { return {}; } })();
    const save = o => { try { localStorage.setItem(WLK, JSON.stringify(Object.assign(st, o))); } catch {} };
    const force = /[?&]wl=1\b/.test(location.search);
    const rested = st.joined || (st.no && Date.now() - st.no < 14 * 864e5);
    const phone = matchMedia("(max-width: 760px)").matches;
    let shown = false, lastFocus = null;
    const open = how => {
      if (document.body.style.overflow === "hidden" && !force) return;   // cart or menu is open
      lastFocus = document.activeElement; wl.hidden = false; wlTeaser.hidden = true;
      requestAnimationFrame(() => wl.classList.add("is-on"));
      document.body.style.overflow = "hidden"; $("#wlEmail").focus({ preventScroll: true });
      track("welcome_open", { how });
    };
    const close = () => {
      wl.classList.remove("is-on"); document.body.style.overflow = "";
      setTimeout(() => { wl.hidden = true; }, 250);
      if (!st.joined) save({ no: Date.now() });
      if (lastFocus) lastFocus.focus({ preventScroll: true });
    };
    const trigger = how => {
      if (shown) return; shown = true;
      if (phone && !force) { wlTeaser.hidden = false; requestAnimationFrame(() => wlTeaser.classList.add("is-on")); track("welcome_teaser", { how }); }
      else open(how);
    };
    if (force || (!rested && !navigator.webdriver)) {
      if (force) setTimeout(() => trigger("forced"), 300);
      setTimeout(() => trigger("time"), 30000);
      addEventListener("scroll", () => { if (scrollY > (document.documentElement.scrollHeight - innerHeight) * .5) trigger("scroll"); }, { passive: true });
      document.addEventListener("mouseout", e => { if (!e.relatedTarget && e.clientY < 8) trigger("exit"); });
    }
    wlTeaser.addEventListener("click", () => open("teaser"));
    $$("[data-wl-close]", wl).forEach(b => b.addEventListener("click", close));
    document.addEventListener("keydown", e => { if (e.key === "Escape" && !wl.hidden) close(); });
    wl.addEventListener("keydown", e => {
      if (e.key === "Tab") {   // keep focus inside the dialog
        const f = $$("button, input, a[href]", wl).filter(x => x.offsetParent);
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });
    $("#wlForm").addEventListener("submit", e => {
      e.preventDefault();
      const ok = /\S+@\S+\.\S+/.test($("#wlEmail").value.trim()), consent = $("#wlConsent").checked;
      $("#wlErr").textContent = !ok ? t("clubBad") : !consent ? t("wlConsent") : "";
      if (!ok || !consent) return;
      save({ joined: Date.now() }); track("sign_up", { source: "welcome" });
      $(".wl-ask", wl).hidden = true; $(".wl-done", wl).hidden = false;
      $(".wl-done .btn", wl).focus();
    });
  }

  // Contact, B2B and tasting forms: check required fields, then a demo confirmation (nothing is sent).
  $$("form.cform").forEach(f => f.addEventListener("submit", e => {
    e.preventDefault();
    const ok = $$("[required]", f).every(i => i.value.trim() && (i.type !== "email" || /\S+@\S+\.\S+/.test(i.value.trim())));
    $(".cform-msg", f).textContent = ok ? t("contactOk") : t("contactBad");
    if (ok) { f.reset(); track("form_submit", { form: f.id }); }
  }));
  // ?aihe=b2b preselects the contact topic; tasting cards preselect the event in the booking form
  const topic = $("#cfTopic"), aihe = params.get("aihe");
  if (topic && aihe && $(`option[value="${CSS.escape(aihe)}"]`, topic)) topic.value = aihe;
  const tfEvent = $("#tfEvent");
  if (tfEvent) document.addEventListener("click", e => {
    const c = e.target.closest("[data-event]"); if (!c) return;
    const i = [...tfEvent.options].findIndex(o => o.dataset.fi === c.dataset.event || o.text === c.dataset.event);
    if (i >= 0) tfEvent.selectedIndex = i;
  });
  if (tfEvent) [...tfEvent.options].forEach(o => { o.dataset.fi = o.text; });

  /* ================= Hero slideshow [Emotion first: one feeling per slide, a slide for everyone] =================
     Dots + arrows, a small pause button. WCAG 2.2.2: pause button, pauses on hover/keyboard focus,
     off-screen and in a hidden tab, no autoplay with prefers-reduced-motion. */
  const hero = $("#hero");
  let syncHero = () => {};
  if (hero) {
    const slides = $$(".slide", hero), dots = $$(".hero-dot", hero), pauseBtn = $("#heroPause");
    const SLIDE_MS = 6000;
    let cur = 0, elapsed = 0, userPaused = reduceMotion, hovering = false, focused = false, offscreen = false;
    syncHero = () => {
      hero.classList.toggle("is-paused", userPaused || hovering || focused || offscreen || document.hidden);
      pauseBtn.setAttribute("aria-pressed", String(userPaused));
      pauseBtn.setAttribute("aria-label", t(userPaused ? "heroPlay" : "heroPause"));
      hero.setAttribute("aria-roledescription", t("carousel"));
      slides.forEach(s => s.setAttribute("aria-roledescription", t("slide")));
      dots.forEach((b, k) => b.setAttribute("aria-label", t("goSlide", k + 1, slides.length)));
      $$("[data-hero-dir]", hero).forEach(b => b.setAttribute("aria-label", t(+b.dataset.heroDir < 0 ? "prevSlide" : "nextSlide")));
    };
    const show = i => {
      i = (i + slides.length) % slides.length; elapsed = 0; if (i === cur) return;
      slides[cur].classList.remove("is-on"); dots[cur].classList.remove("is-on"); dots[cur].removeAttribute("aria-current");
      cur = i;
      slides[cur].classList.add("is-on"); dots[cur].classList.add("is-on"); dots[cur].setAttribute("aria-current", "true");
      slides.forEach((s, k) => { s.inert = k !== cur; s.setAttribute("aria-hidden", String(k !== cur)); });
      const num = $("#heroNum"); if (num) num.textContent = String(cur + 1).padStart(2, "0");
      track("hero_slide", { slide: cur + 1 });
    };
    slides.forEach((s, k) => { s.inert = k !== 0; s.setAttribute("aria-hidden", String(k !== 0)); });
    setInterval(() => { if (!hero.classList.contains("is-paused") && (elapsed += 200) >= SLIDE_MS) show(cur + 1); }, 200);
    dots.forEach((b, k) => b.addEventListener("click", () => show(k)));
    $$("[data-hero-dir]", hero).forEach(b => b.addEventListener("click", () => show(cur + +b.dataset.heroDir)));
    pauseBtn.addEventListener("click", () => { userPaused = !userPaused; syncHero(); });
    $$(".slide-copy, .panel-copy, .hero-ctrl, .hero-dots", hero).forEach(el => {
      el.addEventListener("mouseenter", () => { hovering = true; syncHero(); });
      el.addEventListener("mouseleave", () => { hovering = false; syncHero(); });
    });
    hero.addEventListener("focusin", e => { focused = e.target.matches(":focus-visible"); syncHero(); });
    hero.addEventListener("focusout", () => { focused = false; syncHero(); });
    hero.addEventListener("keydown", e => {
      if (e.key === "ArrowRight") show(cur + 1); else if (e.key === "ArrowLeft") show(cur - 1);
    });
    let sx = null, sy = 0;
    hero.addEventListener("touchstart", e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    hero.addEventListener("touchend", e => {
      if (sx == null) return;
      const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; sx = null;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) show(cur + (dx < 0 ? 1 : -1));
    }, { passive: true });
    new IntersectionObserver(([en]) => { offscreen = !en.isIntersecting; syncHero(); }, { threshold: .2 }).observe(hero);
    document.addEventListener("visibilitychange", syncHero);
    requestAnimationFrame(() => hero.classList.add("is-in"));
  }

  /* ================= Render everything (also on language switch) ================= */
  function renderAll() {
    applyStatic();
    renderRails(); renderCocktails(); renderBundles(); renderGiftGrid(); renderChips(); renderGrid(); renderQuiz(); tick(); renderCart(); syncHero();
    tickers.forEach(x => x.build()); // clones copy the freshly translated items
  }
  renderAll();

  /* ================= Reveal on scroll ================= */
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } }), { rootMargin: "0px 0px -10% 0px" });
  $$(".reveal").forEach(el => io.observe(el));

  /* ================= Analytics hook (wire to GA4 / Meta pixel) ================= */
  function track(ev, data) { (window.dataLayer = window.dataLayer || []).push({ event: ev, page: PAGE, lang, ...data }); }
})();
