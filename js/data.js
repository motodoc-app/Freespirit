/* Real catalogue data pulled from freespiritdrink.com (WooCommerce Store API, Dec 2026).
   Prices in EUR. `reg` = regular price when on sale. `slug` maps to https://freespiritdrink.com/<slug>/
   Taste/moment tags power the drink finder + recommendations. */

window.FS = window.FS || {};

FS.SHOP = "https://freespiritdrink.com/";
FS.FREE_SHIPPING = 50;           // "Ilmainen toimitus yli 50 €" (site banner)
FS.CHRISTMAS = "2026-12-24T00:00:00+02:00";
/* TODO(client): confirm the real last-order date for Christmas delivery and set it here.
   When set, the gift section shows "Tilaa viimeistään …" instead of only the Christmas countdown. */
FS.XMAS_LAST_ORDER = null;        // e.g. "2026-12-19T23:59:00+02:00"

FS.products = [
  // ---------- Still wines ----------
  { id: 6975, brand: "Ohne Kater", name: "Cuvée Rot", type: "Punaviini", cat: "viinit", price: 17, slug: "ohne-kater-cuvee-rot-alkoholiton-punaviini",
    note: "Kuiva ja keskitäyteläinen. Punaista hedelmää, pippuria ja suklaata.", flag: "Myydyin punaviini",
    taste: ["full", "dry"], moment: ["dinner", "self"], style: "wine", rank: 1 },
  { id: 8861, brand: "Nett", name: "Reverse Sauvignon Blanc", type: "Valkoviini", cat: "viinit", price: 17, slug: "nett-reverse-sauvignon-blanc-alkoholiton-valkoviini",
    note: "Raikkaan hapokas. Karviainen, sitrus ja yrtit.", flag: "Suosittu",
    taste: ["fresh", "dry"], moment: ["dinner", "sauna"], style: "wine", rank: 4 },
  { id: 6983, brand: "Sonríe", name: "Tinto", type: "Punaviini", cat: "viinit", price: 17, slug: "sonrie-tinto-alkoholiton-punaviini",
    note: "Pehmeä ja helposti lähestyttävä. Kypsiä punaisia marjoja.",
    taste: ["fruity", "full"], moment: ["dinner", "party"], style: "wine", rank: 14 },
  { id: 6977, brand: "Sonríe", name: "12 Months", type: "Punaviini · tammikypsytetty", cat: "viinit", price: 21, slug: "sonrie-tinto-12-months-alkoholiton-punaviini",
    note: "12 kk tammessa. Tempranillo, syvyyttä ja rakennetta.",
    taste: ["full"], moment: ["dinner", "gift"], style: "wine", rank: 10 },
  { id: 8866, brand: "Nett", name: "Evil Twin Orange Extra Brut", type: "Orange-viini", cat: "viinit", price: 27, slug: "nett-evil-twin-orange-wine-extra-brut-alkoholiton-viini",
    note: "Erittäin kuiva. Pomeranssia, mausteisuutta, hiivaisuutta.",
    taste: ["dry", "bitter"], moment: ["dinner"], style: "wine", rank: 16 },

  // ---------- Sparkling ----------
  { id: 6085, brand: "Prima Pavé", name: "Grand Cuvée", type: "Kuohuviini · kuiva", cat: "kuohuviinit", price: 26, slug: "prima-pave-grand-cuvee-alkoholiton-kuohuviini",
    note: "Kermainen suutuntuma, hienot kuplat, pitkä jälkimaku.", flag: "Sommelierien suosikki",
    taste: ["dry", "fresh"], moment: ["celebrate", "gift", "dinner"], style: "bubbles", rank: 2 },
  { id: 6086, brand: "Prima Pavé", name: "Rosé Brut", type: "Roséekuohuviini", cat: "kuohuviinit", price: 24, slug: "prima-pave-rose-brut-alkoholiton-kuohuviini",
    note: "Kuiva italialainen rosé. Punaherukkaa ja kukkaisuutta.", flag: "Suosittu",
    taste: ["fruity", "dry"], moment: ["celebrate", "self", "sauna"], style: "bubbles", rank: 3 },
  { id: 7048, brand: "French Bloom", name: "L’Extra Brut", type: "Kuohuviini · 0 g/l sokeria", cat: "kuohuviinit", price: 39, slug: "french-bloom-lextra-brut-alkoholiton-kuohuviini",
    note: "Blanc de Blancs ilman sokeria. Samppanjan ystäville.", flag: "Michelin Guiden juomapartneri",
    taste: ["dry", "fresh"], moment: ["celebrate", "gift"], style: "bubbles", rank: 5 },
  { id: 6071, brand: "French Bloom", name: "Le Rosé", type: "Roséekuohuviini", cat: "kuohuviinit", price: 29, slug: "french-bloom-le-rose-alkoholiton-kuohuviini",
    note: "Palkittu. Mineraalinen, raikas ja kevyen täyteläinen.", flag: "Palkittu",
    taste: ["fruity", "fresh"], moment: ["celebrate", "gift"], style: "bubbles", rank: 8 },
  { id: 6095, brand: "So Jennie", name: "Blanc Dry", type: "Kuohuva · Pariisi", cat: "kuohuviinit", price: 17, reg: 24, slug: "so-jennie-blanc-dry-alkoholiton-kuohuviini",
    note: "Kuiva ja kauniin hapokas. Hienojakoiset kuplat.", flag: "Palkittu",
    taste: ["dry", "fresh"], moment: ["celebrate", "party"], style: "bubbles", rank: 6 },
  { id: 6084, brand: "Prima Pavé", name: "Blanc de Blancs", type: "Kuohuviini · kuiva", cat: "kuohuviinit", price: 24, slug: "prima-pave-blanc-de-blancs-alkoholiton-kuohuviini",
    note: "Raikas hapokkuus, hedelmäiset aromit.", flag: "Palkittu",
    taste: ["fresh", "dry"], moment: ["celebrate", "dinner"], style: "bubbles", rank: 12 },
  { id: 6096, brand: "So Jennie", name: "Rosé", type: "Kuohuva · Pariisi", cat: "kuohuviinit", price: 24, slug: "so-jennie-rose-alkoholiton-kuohuviini",
    note: "Chardonnay, Gamay ja Muscat. Pitkäkestoiset kuplat.",
    taste: ["fruity"], moment: ["celebrate", "gift"], style: "bubbles", rank: 15 },
  { id: 6093, brand: "Saicho", name: "Hojicha", type: "Kuohuva tee", cat: "muut", price: 23, slug: "saicho-hojicha-alkoholiton-kuohuva-tee",
    note: "Paahdettu japanilainen tee. Gastronominen ja syvä.",
    taste: ["dry", "bitter"], moment: ["dinner", "self"], style: "bubbles", rank: 18 },

  // ---------- Spirits & cocktails ----------
  { id: 6105, brand: "Varvaglione 1921", name: "Spritz", type: "Valmis cocktail", cat: "spiritit", price: 15, slug: "varvaglione-1921-spritz-alkoholiton-spritz",
    note: "Karvasappelsiini, kiniini ja kevyt kupla. Avaa ja kaada.", flag: "Suosittu",
    taste: ["bitter", "fruity"], moment: ["party", "sauna", "self"], style: "cocktail", rank: 2.5 },
  { id: 6102, brand: "Abstinence", name: "Cape Floral", type: "Gin-tyylinen", cat: "spiritit", price: 15, reg: 30, slug: "abstinence-cape-floral-alkoholiton-spirit",
    note: "Kukkainen ja yrttinen. Täydellinen G&T-pohja.",
    taste: ["bitter", "fresh"], moment: ["party", "sauna"], style: "cocktail", rank: 7 },
  { id: 7019, brand: "Beverfree", name: "Botanical", type: "Gin-tyylinen", cat: "spiritit", price: 35, slug: "beverfree-botanical-alkoholiton-gin",
    note: "Klassinen kataja, moderni alkoholiton muoto.",
    taste: ["bitter", "fresh"], moment: ["party"], style: "cocktail", rank: 13 },
  { id: 9980, brand: "Beverfree", name: "Agave Blanco", type: "Tequila-tyylinen", cat: "spiritit", price: 35, slug: "beverfree-agave-blanco-alkoholiton-tequila",
    note: "Paahdettu agave, savuisuus ja pehmeä makeus.",
    taste: ["bitter", "full"], moment: ["party"], style: "cocktail", rank: 17 },
  { id: 6090, brand: "Rebels 0.0%", name: "Malt Blend", type: "Viski-tyylinen", cat: "spiritit", price: 35, slug: "rebels-0-0-malt-blend-alkoholiton-spirit",
    note: "Bourbon-tyyli: tammi, vanilja ja jälkilämpö.",
    taste: ["full"], moment: ["self", "gift"], style: "cocktail", rank: 11 },
  { id: 8582, brand: "Abstinence", name: "Cape Spice Rum", type: "Rommi-tyylinen", cat: "spiritit", price: 30, slug: "abstinence-cape-spice-rum-alkoholiton-spirit",
    note: "Aito vanilja ja mausteet. Sellaisenaan tai drinkkiin.",
    taste: ["full", "fruity"], moment: ["party", "self"], style: "cocktail", rank: 19 },
  { id: 7195, brand: "Bella", name: "Crema di Limoncello", type: "Likööri", cat: "spiritit", price: 35, slug: "bella-crema-di-limone-alkoholiton-limoncello",
    note: "Luomusitruunat. Samettinen ja raikas.",
    taste: ["fruity", "fresh"], moment: ["party", "sauna"], style: "cocktail", rank: 9 },
  { id: 7252, brand: "Bella", name: "Crema di Caramello", type: "Kermalikööri", cat: "spiritit", price: 35, slug: "bella-crema-di-caramello-alkoholiton-kermalikoori",
    note: "Suolakaramelli. Ihana kahviin ja jälkiruokaan.",
    taste: ["full"], moment: ["self", "gift"], style: "cocktail", rank: 20 },

  // ---------- Bundles ----------
  { id: 6906, brand: "Prima Pavé", name: "Grand Cuvée × 2", type: "Pakettitarjous · 2 pulloa", cat: "paketit", price: 47, reg: 52, slug: "2-x-prima-pave-grand-cuvee-alkoholiton-kuohuviini",
    note: "Kestosuosikki tuplana.", taste: ["dry"], moment: ["celebrate", "gift"], style: "bubbles", bundle: true, rank: 21 },
  { id: 7268, brand: "Free Spirit", name: "Best-Sellers II – punaviinipaketti", type: "3 pulloa", cat: "paketit", price: 49, slug: "best-sellers-alkoholiton-punaviini-paketti",
    note: "Kolme ravintoloiden suosimaa punaviiniä.", taste: ["full"], moment: ["dinner", "gift"], style: "wine", bundle: true, rank: 22 },
  { id: 9114, brand: "Free Spirit", name: "Juhlajuomat V – Limoncello Spritz", type: "3 pulloa", cat: "paketit", price: 65, slug: "juhlajuomat-5-alkoholiton-limoncello-spritz-paketti",
    note: "1 × Bella Limoncello + 2 × Noughty kuohuviini.", taste: ["fruity"], moment: ["party", "celebrate"], style: "cocktail", bundle: true, rank: 23 },
  { id: 7428, brand: "Free Spirit", name: "Negroni-cocktailpaketti", type: "Vermut + bitter + gin", cat: "paketit", price: 90, slug: "alkoholiton-negroni-cocktail-paketti",
    note: "Kaikki klassikkoon. Resepti mukana.", taste: ["bitter"], moment: ["party", "self", "gift"], style: "cocktail", bundle: true, rank: 24 },
  { id: 8293, brand: "Lahja", name: "Bestseller-kuohuviinit lahjapakkauksessa", type: "Prima Pavé + French Bloom", cat: "lahjat", price: 65, slug: "alkoholiton-joululahja-bestseller-kuohuviinit-prima-pave-ja-french-bloom",
    note: "Kaksi suosikkia rusetilla.", taste: ["dry"], moment: ["gift", "celebrate"], style: "bubbles", bundle: true, rank: 25 },
  { id: 8523, brand: "Lahja", name: "French Bloom Le Blanc lahjapakkauksessa", type: "1 pullo + lahjapakkaus", cat: "lahjat", price: 27, slug: "alkoholiton-joululahja-bestseller-kuohuviini-lll-french-bloom-blanc-750-ml",
    note: "Michelin Guiden ja F1:n virallinen alkoholiton juomapartneri.", taste: ["dry"], moment: ["gift"], style: "bubbles", bundle: true, rank: 26 },

  // ---------- Small formats (used by the free-shipping gap closer) ----------
  { id: 9668, brand: "Prima Pavé", name: "Rosé Brut 200 ml", type: "Minipullo", cat: "mini", price: 9, slug: "prima-pave-rose-brut-alkoholiton-kuohuviini-200-ml", img: 6086, mini: true, taste: ["fruity"], moment: [], style: "bubbles", rank: 90 },
  { id: 9648, brand: "Prima Pavé", name: "Blanc de Blancs 200 ml", type: "Minipullo", cat: "mini", price: 9, slug: "prima-pave-blanc-de-blancs-alkoholiton-kuohuviini-200-ml", img: 6084, mini: true, taste: ["dry"], moment: [], style: "bubbles", rank: 91 },
  { id: 6921, brand: "So Jennie", name: "Blanc Dry 375 ml", type: "Puolikas", cat: "mini", price: 11, reg: 15, slug: "so-jennie-blanc-dry-alkoholiton-kuohuviini-pieni-375ml", img: 6095, mini: true, taste: ["dry"], moment: [], style: "bubbles", rank: 92 },

  // ---------- Gift cards ----------
  { id: 6788, brand: "Lahjakortti", name: "30 €", type: "Digitaalinen tai fyysinen", cat: "lahjakortti", price: 30, slug: "lahjakortti-alkoholiton-lahja-30e", img: "giftcard", gc: true, taste: [], moment: [], rank: 95 },
  { id: 6787, brand: "Lahjakortti", name: "100 €", type: "Digitaalinen tai fyysinen", cat: "lahjakortti", price: 100, slug: "lahjakortti-alkoholiton-lahja-100e", img: "giftcard", gc: true, taste: [], moment: [], rank: 96 }
];

FS.byId = Object.fromEntries(FS.products.map(p => [p.id, p]));
FS.img = p => {
  const k = p.img ?? p.id;
  return k === "giftcard" ? "assets/giftcard.webp" : `assets/p/${k}.webp`;
};
FS.url = p => FS.SHOP + p.slug + "/";

FS.cocktails = [
  { name: "Alkoholiton Negroni", img: "negroni", time: "3 min", desc: "Katkera, makea, täydellinen.", items: [7428] },
  { name: "Limoncello Spritz", img: "limoncello-spritz", time: "2 min", desc: "Kesä lasissa – ympäri vuoden.", items: [7195, 6095] },
  { name: "Glögi Spritz", img: "glogi-spritz", time: "2 min", desc: "Joulun mausteet ja kupla.", items: [6086] },
  { name: "Margarita", img: "margarita", time: "4 min", desc: "Agave, lime ja suolareunus.", items: [9980] },
  { name: "Bitter Old Fashioned", img: "old-fashioned", time: "3 min", desc: "Tammi, vanilja, appelsiininkuori.", items: [6090] },
  { name: "Virgin Rossini", img: "rossini", time: "2 min", desc: "Mansikka ja kuiva kupla.", items: [6085] },
  { name: "Frozen Spritz", img: "frozen-spritz", time: "3 min", desc: "Jäinen, karvas, raikas.", items: [6105] },
  { name: "Irish Coffee", img: "irish-coffee", time: "4 min", desc: "Kahvi, kerma ja karamelli.", items: [7252] }
];

FS.moments = [
  { key: "dinner", title: "Illallinen ystäville", kicker: "Ruokaviinit", img: "dinner" },
  { key: "celebrate", title: "Malja juhlahetkelle", kicker: "Kuohuviinit", img: "toast" },
  { key: "sauna", title: "Saunan jälkeen", kicker: "Raikkaat & kuplivat", img: "sauna" },
  { key: "party", title: "Ilta omilla ehdoilla", kicker: "Cocktailit & spiritit", img: "friends" },
  { key: "gift", title: "Lahja, joka muistetaan", kicker: "Lahjat & paketit", img: "gift" },
  { key: "self", title: "Hetki itselle", kicker: "Rauhallinen ilta", img: "moody-negroni" }
];
