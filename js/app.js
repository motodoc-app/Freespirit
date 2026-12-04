/* Free Spirit concept — interactions (bilingual FI / EN)
   Conversion mechanics are annotated with [CRO] comments. */
(() => {
  "use strict";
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
  const DYN = ["railBest", "railMoments", "railCocktails", "bundles", "chips", "grid", "quiz", "countdown", "drawerBody", "drawerFoot", "shipMsg", "toast", "press", "cartCount", "mbarCart", "langSwitch", "langSwitchM"];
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
  const fiTitle = document.title, metaDesc = $('meta[name="description"]'), fiDesc = metaDesc && metaDesc.content;

  function applyStatic() {
    const en = lang === "en";
    document.documentElement.lang = lang;
    document.title = en ? FS.EN.meta.title : fiTitle;
    if (metaDesc) metaDesc.content = en ? FS.EN.meta.desc : fiDesc;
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
    if (p.rank && p.rank <= 3) b.push(`<span class="badge badge-dark">${t("bestseller")}</span>`);
    return b.join("");
  }
  // [CRO: price reframing] A 750 ml bottle pours ~6 glasses (125 ml): "17 €" becomes "≈ 2,83 € / lasi".
  const perGlass = p => (p.cat === "viinit" || p.cat === "kuohuviinit") ? `<span class="pg">${t("perGlass", eur(p.price / 6))}</span>` : "";
  function card(p) {
    const flagTxt = L(p, "flag");
    const flag = p.reg ? `<p class="pcard-flag">${t("sale")}</p>` : flagTxt ? `<p class="pcard-flag neutral">${flagTxt}</p>` : "";
    const note = L(p, "note");
    return `<article class="pcard">
      <a class="pcard-media" href="${FS.url(p)}" aria-label="${fullName(p)}">
        <div class="pcard-badges">${badgeHTML(p)}</div>
        <img src="${FS.img(p)}" alt="${fullName(p)}" loading="lazy" width="800" height="800">
      </a>
      <button class="quick-add" data-add="${p.id}" aria-label="${t("addTo", fullName(p))}"><svg><use href="#i-plus"/></svg><span class="ql">${t("add")}</span></button>
      <div class="pcard-body">
        ${flag}
        <h3 class="pcard-name">${fullName(p)}</h3>
        <p class="pcard-type">${L(p, "type")}</p>
        ${note ? `<p class="pcard-note">${note}</p>` : ""}
        <div class="price">${eur(p.price)}${p.reg ? ` <s>${eur(p.reg)}</s>` : ""}${perGlass(p)}</div>
      </div>
    </article>`;
  }

  /* ================= Rails ================= */
  const shoppable = FS.products.filter(p => !p.mini && !p.gc && !p.bundle);
  const best = [...shoppable].sort((a, b) => a.rank - b.rank).slice(0, 10);
  const mom = m => lang === "en" ? FS.EN_MOMENTS[m.key] : m;
  function renderRails() {
    $("#railBest").innerHTML = best.map(card).join("");
    $("#railMoments").innerHTML = FS.moments.map(m => `
      <a class="moment" href="#valikoima" data-moment="${m.key}">
        <img src="assets/${m.img}.webp" alt="" loading="lazy">
        <div class="moment-copy"><p>${mom(m).kicker}</p><h3 class="display d-m">${mom(m).title}</h3><span class="btn btn-light btn-sm">${t("shopNow")}</span></div>
      </a>`).join("");
    $("#railCocktails").innerHTML = FS.cocktails.map((c, i) => {
      const total = c.items.reduce((s, id) => s + P[id].price, 0);
      const tx = lang === "en" ? FS.EN_COCKTAILS[i] : c;
      return `<article class="cocktail">
        <img src="assets/c/${c.img}.webp" alt="${tx.name}" loading="lazy">
        <div class="cocktail-body">
          <h3>${tx.name}</h3><p>${tx.desc} · ${c.time}</p>
          <div class="row"><span>${t("ingredients", eur(total))}</span><button class="btn btn-dark btn-sm" data-recipe="${i}">${t("buyIngredients")}</button></div>
        </div></article>`;
    }).join("");
    railState();
  }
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

  /* ================= Bundles [CRO: anchoring + decoy, middle option featured] ================= */
  const bundleDefs = [
    { id: 6906, tag: "Säästä 5 €", perks: ["2 × Grand Cuvée", "Sommelierien suosikki", "Täydellinen juhlaan"] },
    { id: 9114, tag: "Suosituin", featured: true, perks: ["Koko spritz-ilta valmiina", "1 × Bella Limoncello", "2 × Noughty kuohuviini", "Ilmainen toimitus"] },
    { id: 7268, tag: "3 pulloa", perks: ["Ravintoloiden suosimat", "Kolme eri tyyliä", "Ilmainen toimitus"] }
  ];
  function renderBundles() {
    $("#bundles").innerHTML = bundleDefs.map(d => {
      const p = P[d.id], x = lang === "en" ? FS.EN_BUNDLE_PERKS[d.id] : d;
      const title = p.brand === "Free Spirit" ? L(p, "name") : `${L(p, "brand")} ${L(p, "name")}`;
      return `<article class="bundle ${d.featured ? "featured" : ""} reveal is-in">
        <span class="badge ${d.featured ? "badge-aqua" : ""} bundle-tag">${x.tag}</span>
        <img src="${FS.img(p)}" alt="${title}" loading="lazy">
        <div class="bundle-body">
          <h3>${title}</h3>
          <p class="bundle-sub">${L(p, "note")}</p>
          <ul>${x.perks.map(v => `<li>${v}</li>`).join("")}</ul>
          <div class="price">${eur(p.price)}${p.reg ? ` <s>${eur(p.reg)}</s>` : ""}</div>
          <button class="btn ${d.featured ? "btn-aqua" : "btn-dark"} btn-block" data-add="${p.id}">${t("addToBag")}</button>
        </div></article>`;
    }).join("");
  }

  /* ================= Catalogue with filter chips ================= */
  const filters = [
    { k: "all", label: () => t("all"), fn: () => true },
    { k: "kuohuviinit", label: () => t("fSparkling"), fn: p => p.cat === "kuohuviinit" },
    { k: "viinit", label: () => t("fWine"), fn: p => p.cat === "viinit" },
    { k: "spiritit", label: () => t("fSpirits"), fn: p => p.cat === "spiritit" },
    { k: "sale", label: () => t("fSale"), fn: p => !!p.reg },
    ...FS.moments.map(m => ({ k: "m-" + m.key, label: () => mom(m).title, fn: p => p.moment.includes(m.key), hidden: true }))
  ];
  const catalogue = FS.products.filter(p => !p.mini && !p.gc);
  let activeFilter = "all", query = "";
  function renderChips() {
    $("#chips").innerHTML = filters.filter(f => !f.hidden || f.k === activeFilter).map(f => {
      const n = catalogue.filter(f.fn).length;
      return `<button class="chip" data-filter="${f.k}" aria-pressed="${f.k === activeFilter}">${f.label()}<span class="n">${n}</span></button>`;
    }).join("");
  }
  const esc = s => s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  function renderGrid() {
    const f = filters.find(x => x.k === activeFilter);
    const q = query.trim().toLowerCase();
    const hay = p => `${p.brand} ${p.name} ${p.type} ${p.note || ""} ${L(p, "type")} ${L(p, "note") || ""} ${L(p, "name")}`.toLowerCase();
    const list = catalogue.filter(f.fn).filter(p => !q || hay(p).includes(q)).sort((a, b) => a.rank - b.rank);
    $("#grid").innerHTML = list.length ? list.map(card).join("") :
      `<p style="grid-column:1/-1;color:var(--muted)">${t("noHits", esc(q))} <a class="link-u" href="#loyda">${t("tryFinder")}</a></p>`;
  }
  $("#chips").addEventListener("click", e => {
    const b = e.target.closest("[data-filter]"); if (!b) return;
    activeFilter = b.dataset.filter; renderChips(); renderGrid();
  });
  // Any "shop by" link on the page (hero CTAs, reasons mosaic, moment cards) pre-filters the catalogue.
  document.addEventListener("click", e => {
    const a = e.target.closest("[data-go],[data-moment]"); if (!a) return;
    const k = a.dataset.go || "m-" + a.dataset.moment;
    if (!filters.some(f => f.k === k)) return;
    activeFilter = k; query = ""; $("#searchInput").value = ""; renderChips(); renderGrid();
    track("shop_by", { filter: k });
  });
  $("#searchInput").addEventListener("input", e => {
    query = e.target.value; activeFilter = "all"; renderChips(); renderGrid();
    if (query.length === 1) document.getElementById("valikoima").scrollIntoView({ behavior: "smooth" });
  });

  /* ================= Drink finder [CRO: commitment & consistency, reduces choice overload] ================= */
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
    const Q = FS.QUIZ[lang];
    const prog = `<div class="quiz-progress">${Q.map((_, i) => `<i class="${i < step || step === Q.length ? "done" : ""}"></i>`).join("")}</div>`;
    if (step < Q.length) {
      const q = Q[step];
      quiz.innerHTML = `${prog}
        <p class="quiz-step-label">${t("qOf", step + 1, Q.length)}</p>
        <h3 class="quiz-q">${q.label}</h3>
        <div class="quiz-opts">${q.opts.map(([v, e, ti, s]) => `<button class="quiz-opt ${ans[q.key] === v ? "sel" : ""}" data-v="${v}"><span class="e" aria-hidden="true">${e}</span><b>${ti}</b><small>${s}</small></button>`).join("")}</div>
        <div class="quiz-foot">${step ? `<button class="quiz-back" data-back>${t("back")}</button>` : "<span></span>"}<span style="color:#a1a1a6;font-size:13px">${t("eta")[step]}</span></div>`;
      return;
    }
    const picks = FS.products.filter(p => !p.mini && !p.gc).map(p => ({ p, s: score(p) })).sort((a, b) => b.s - a.s).slice(0, 3).map(x => x.p);
    const total = picks.reduce((s, p) => s + p.price, 0);
    const pct = [98, 94, 91];
    quiz.innerHTML = `${prog}
      <p class="quiz-step-label">${t("done")}</p>
      <h3 class="quiz-q">${t("yourThree")}</h3>
      <div class="quiz-results">${picks.map((p, i) => `
        <div class="qr-item"><img src="${FS.img(p)}" alt="">
          <div><span class="match">${t("match", pct[i])}</span><b>${fullName(p)}</b><small>${L(p, "note") || L(p, "type")}</small></div>
          <div style="text-align:right"><div class="p">${eur(p.price)}</div><button class="btn btn-light btn-sm" style="margin-top:6px;height:32px;padding:0 12px" data-add="${p.id}">${t("add")}</button></div>
        </div>`).join("")}</div>
      <div class="quiz-total"><span>${t("setTotal", picks.length)}</span><strong>${eur(total)}</strong></div>
      <button class="btn btn-aqua btn-block" data-add-set="${picks.map(p => p.id).join(",")}">${t("addAll")}</button>
      <p class="quiz-ship">${total >= FS.FREE_SHIPPING ? t("setFree") : t("setGap", eur(FS.FREE_SHIPPING - total))}</p>
      <div class="quiz-foot"><button class="quiz-back" data-restart>${t("restart")}</button><a class="quiz-back" href="#valikoima">${t("browse")}</a></div>`;
  }
  quiz.addEventListener("click", e => {
    const o = e.target.closest(".quiz-opt");
    if (o) {
      ans[FS.QUIZ[lang][step].key] = o.dataset.v; o.classList.add("sel");
      setTimeout(() => { step++; renderQuiz(); if (step === FS.QUIZ[lang].length) track("quiz_complete", ans); }, 180);
      return;
    }
    if (e.target.closest("[data-back]")) { step = Math.max(0, step - 1); renderQuiz(); }
    if (e.target.closest("[data-restart]")) { step = 0; Object.keys(ans).forEach(k => delete ans[k]); renderQuiz(); }
    const set = e.target.closest("[data-add-set]");
    if (set) {
      set.dataset.addSet.split(",").forEach(id => add(id, 1, { silent: true }));
      set.textContent = t("addedAll"); openCart();
    }
  });

  /* ================= Gift section [CRO: honest urgency — real Christmas date + real 12 h e-gift card] ================= */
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
    $("#countdown").innerHTML = [[days, t("days")], [hrs, t("hours")], [min, t("min")]].map(([n, l]) => `<div><strong>${String(n).padStart(2, "0")}</strong><span>${l}</span></div>`).join("") +
      `<div style="background:none;text-align:left;display:flex;align-items:center;font-size:14px;max-width:150px;line-height:1.3">${FS.XMAS_LAST_ORDER ? t("toLast") : t("toXmas")}</div>`;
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
      body.innerHTML = `<div class="empty"><h3>${t("emptyH")}</h3><p>${t("emptyP")}</p><a href="#loyda" class="btn btn-dark" data-close>${t("findDrink")}</a></div>`;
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

  /* ================= Press marquee ================= */
  const pressEl = $("#press");
  if (pressEl) {
    const press = [["Helsingin Sanomat", 0], ["MTV Uutiset", 1], ["Ilta-Sanomat", 1], ["HBL", 0], ["Talouselämä", 0], ["Iltalehti", 1], ["Gloria", 0], ["SVT", 1], ["Radio Helsinki", 1], ["Helsingin Uutiset", 0]];
    const html = press.map(([n, s]) => `<span class="${s ? "sans" : ""}">${n}</span>`).join("");
    pressEl.innerHTML = html + html;
  }

  /* ================= Header: hide on scroll down, show on up (Nike) ================= */
  const header = $(".header"); let lastY = scrollY;
  const mbar = $("#mbar");
  addEventListener("scroll", () => {
    const y = scrollY;
    header.classList.toggle("is-scrolled", y > 10);
    header.classList.toggle("is-hidden", y > 400 && y > lastY && !$("#mega").classList.contains("is-open"));
    mbar.classList.toggle("is-on", y > innerHeight * 0.8);
    lastY = y;
  }, { passive: true });

  /* ================= Mega menu ================= */
  const mega = $("#mega"), megaBtn = $(".has-mega button");
  let mt;
  const openMega = () => { clearTimeout(mt); mega.classList.add("is-open"); megaBtn.setAttribute("aria-expanded", "true"); megaBtn.parentElement.classList.add("is-open"); };
  const closeMega = () => { mt = setTimeout(() => { mega.classList.remove("is-open"); megaBtn.setAttribute("aria-expanded", "false"); megaBtn.parentElement.classList.remove("is-open"); }, 120); };
  megaBtn.addEventListener("mouseenter", openMega); megaBtn.addEventListener("mouseleave", closeMega);
  mega.addEventListener("mouseenter", openMega); mega.addEventListener("mouseleave", closeMega);
  megaBtn.addEventListener("click", () => mega.classList.contains("is-open") ? closeMega() : openMega());

  /* ================= Mobile nav ================= */
  const mnav = $("#mnav");
  const closeNav = () => { mnav.classList.remove("is-on"); mnav.setAttribute("aria-hidden", "true"); };
  $("#menuBtn").addEventListener("click", () => { mnav.classList.add("is-on"); mnav.setAttribute("aria-hidden", "false"); });
  $("#mnavClose").addEventListener("click", closeNav);
  $$("a", mnav).forEach(a => a.addEventListener("click", closeNav));

  /* ================= Announcement rotator ================= */
  const ann = $$(".announce-item"); let ai = 0;
  setInterval(() => { ann[ai].classList.remove("is-on"); ai = (ai + 1) % ann.length; ann[ai].classList.add("is-on"); }, 4200);

  /* ================= Club form ================= */
  $("#clubForm").addEventListener("submit", e => {
    e.preventDefault();
    const ok = /\S+@\S+\.\S+/.test($("#clubEmail").value.trim());
    $("#clubMsg").textContent = ok ? t("clubOk") : t("clubBad");
    if (ok) track("sign_up", {});
  });

  /* ================= Hero slideshow [Emotion first: one feeling per slide, a slide for everyone] =================
     Timing lives in CSS (the progress bar's animation); when it ends we advance. Pausing the
     animation therefore pauses the slideshow. WCAG 2.2.2: visible pause button, pause on
     keyboard focus/hover over the copy, no autoplay with prefers-reduced-motion. */
  const hero = $("#hero"), slides = $$(".slide", hero), tabs = $$(".hero-tab", hero), pauseBtn = $("#heroPause");
  const SLIDE_MS = 7000, reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  hero.style.setProperty("--slide-ms", SLIDE_MS + "ms");
  let cur = 0, userPaused = reduce, hovering = false, focused = false, offscreen = false;
  if (reduce) hero.classList.add("no-auto");
  function syncHero() {
    hero.classList.toggle("is-paused", userPaused || hovering || focused || offscreen || document.hidden);
    pauseBtn.setAttribute("aria-pressed", String(userPaused));
    pauseBtn.setAttribute("aria-label", t(userPaused ? "heroPlay" : "heroPause"));
    hero.setAttribute("aria-roledescription", t("carousel"));
    slides.forEach(s => s.setAttribute("aria-roledescription", t("slide")));
    tabs.forEach((b, k) => b.setAttribute("aria-label", t("showSlide", k + 1, b.textContent.trim())));
  }
  function show(i) {
    i = (i + slides.length) % slides.length; if (i === cur) return;
    slides[cur].classList.remove("is-on"); tabs[cur].classList.remove("is-on"); tabs[cur].removeAttribute("aria-current");
    cur = i;
    slides[cur].classList.add("is-on"); tabs[cur].classList.add("is-on"); tabs[cur].setAttribute("aria-current", "true");
    slides.forEach((s, k) => { s.inert = k !== cur; s.setAttribute("aria-hidden", String(k !== cur)); });
    track("hero_slide", { slide: cur + 1 });
  }
  slides.forEach((s, k) => { s.inert = k !== 0; s.setAttribute("aria-hidden", String(k !== 0)); });
  $("#heroTabs").addEventListener("animationend", e => { if (e.animationName === "heroFill") show(cur + 1); });
  tabs.forEach((b, k) => b.addEventListener("click", () => show(k)));
  pauseBtn.addEventListener("click", () => { userPaused = !userPaused; if (!userPaused) hero.classList.remove("no-auto"); syncHero(); });
  $$(".slide-copy, .hero-nav", hero).forEach(el => {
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

  /* ================= Render everything (also on language switch) ================= */
  function renderAll() {
    applyStatic();
    renderRails(); renderBundles(); renderChips(); renderGrid(); renderQuiz(); tick(); renderCart(); syncHero();
  }
  renderAll();

  /* ================= Reveal on scroll + hero intro ================= */
  requestAnimationFrame(() => $("#hero").classList.add("is-in"));
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } }), { rootMargin: "0px 0px -10% 0px" });
  $$(".reveal").forEach(el => io.observe(el));

  /* ================= Analytics hook (wire to GA4 / Meta pixel) ================= */
  function track(ev, data) { (window.dataLayer = window.dataLayer || []).push({ event: ev, lang, ...data }); }
})();
