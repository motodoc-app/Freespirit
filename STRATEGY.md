# Free Spirit: high-conversion storefront concept

Open `index.html` in a browser. It is static (HTML/CSS/JS) and needs no build step.
All products, prices and claims come from freespiritdrink.com (Store API, Dec 2026).

## Languages
Finnish is in the HTML, which is good for SEO and works without JS. English lives in `js/i18n.js`:
- `FS.EN.text` is keyed by each block's Finnish text.
- `FS.EN_P` holds the product copy.
- `FS.UI` holds the cart, quiz and toast strings.

The FI/EN switch sits in the grey utility bar at the very top (in the menu bar and the menu on phones). The choice is remembered. On a first visit,
the language comes from the browser (Finnish if it is set to Finnish, otherwise English).
To add a string, write it in Finnish in the HTML and add the same text as a key in `FS.EN.text`.

## Who we sell to (audience research, Dec 2026)
The old hero spoke to one segment, the hangover-averse. Buyers of alcohol-free drinks are a much wider group:
- **Moderators, not abstainers.** Most no/low buyers still drink sometimes and swap per occasion ("zebra striping").
  They are choosing a good drink tonight; they are not quitting. ([Euromonitor](https://www.euromonitor.com/newsroom/press-releases/zebra-striping-trend-reshapes-drinking-habits-as-alcohol-market-flatlines-at-0.6-growth))
- **Millennials lead, Gen Z follows.** Millennials make up 61 % of no-alc consumers in IWSR data. Gen Z is moderating and responds to
  identity and belonging more than health lectures. ([BevNET/IWSR](https://www.bevnet.com/news/2024/iwsr-millennials-lead-non-alcoholic-adult-beverage-sales-account-for-61-of-na-beer-drinkers/),
  [FoodNavigator](https://www.foodnavigator-usa.com/Article/2025/05/28/gen-zs-rising-interest-in-non-alcoholic-beverage-require-a-new-marketing-playbook/))
- **Finland is moving fast.** Alko's alcohol-free sales are growing strongly; the main reasons given are wellbeing and sleep.
  ([Verkkouutiset](https://www.verkkouutiset.fi/a/alkoholittomien-juomien-suosio-rajahti/), [Verkkouutiset](https://www.verkkouutiset.fi/a/yha-useampi-suosii-alkoholittomia-juomia-nain-se-nakyy-alkon-myynnissa/), [Yle](https://yle.fi/a/74-20202296))
- **Life-stage reasons:** pregnancy, driving, training, sleep, medication, faith, Dry January, or no reason at all.

So the page sells a **feeling for every reason** and never asks anyone to explain themselves. In the copy, nobody is "giving up" anything.

## What Free Spirit stands for (used across the page)
From the brand's own story page ([free-spirit-tarina](https://freespiritdrink.com/free-spirit-tarina/)):
- "ALKOHOLITON – ANTEEKSIPYYTELEMÄTTÄ" → hero slide 1, *Alkoholiton. Anteeksipyytelemättä.*
- "Alkoholiton premium-viini on meillä perusoikeus" → brand band, *Premium on perusoikeus.*
- Only premium and premium-plus products; exclusive rights to leading producers' most-awarded drinks → the three pillars.
- Jenny Rostain's own words on premium quality → founder quote. The English version is marked "translated from Finnish".

## Copy rules (Nike: few words, one idea, one action)
- A headline is 2–4 plain words. At most one short line under it. One button.
- One idea per block. If two blocks say the same thing, cut one.
- Everyday Finnish, the way friends talk ("Kaikki mukaan.", "Ei selityksiä. Vain kippis."). No jargon such as "premium plus" or "sober curious".
- No emojis, no invented numbers (the quiz no longer shows "98 % match"), no claims we can't back up.

## Site structure: a short landing page, one job per sub-page
The landing page only sells the feeling and points to the next step. Each call to action opens its own page,
so nothing on the landing page competes with anything else.

| Page | Job | Reached from |
|---|---|---|
| `index.html` | Feeling first, then one clear next step | – |
| `juomat.html` | Shop: filter chips, search, bundles (`?f=` and `?q=` in the URL) | "Osta nyt", "Katso kaikki", the reason tiles, the awards, header search |
| `loyda.html` | Drink finder: 3 questions, photo answers, 3 picks, add all | "Löydä juomasi" (hero, door card, mobile bar, empty bag) |
| `lahjat.html` | Christmas gifts: countdown, gift cards, ready-wrapped sets, corporate gifts | Hero slide 2, door card with "N päivää jouluun" |
| `cocktailit.html` | Free recipes, ingredients to the bag in one click | Door card "Sekoita itse." |
| `tarina.html` | Brand promise, founder, press, store and tastings, B2B | Brand band "Lue tarinamme" |
| `yhteystiedot.html` | Store, opening hours and special hours, contacts, B2B, contact form | Header, footer |
| `b2b.html` | B2B & HoReCa: who it's for, free tastings and pairing, how to order, price-list request form | Header, footer, gifts page, story page, contact page |
| `tastingit.html` | Guided tastings (I–III, Christmas party) and events, booking form | Header, footer, story page |
| `toimitus.html` | Delivery times and prices, payment methods, returns | Footer, contact page |

The header, footer, cart drawer, mobile menu and toast live in `js/layout.js`, so every page shares them.
The top of every page follows Nike's three rows:
- a thin grey utility bar: FI | EN on the left; Löydä myymälä | Apua | Liity jäseneksi | Kirjaudu on the right (hidden on phones)
- the white menu bar: logo left, menu centred, search and bag right; it hides on scroll down and comes back on scroll up
- a grey message strip under it with one short line and an underlined link ("Ilmainen toimitus yli 50 €. Lue lisää")
The bag and the language choice carry over between pages (localStorage).

## Landing page flow
1. **Hero slideshow.** Four slides, one feeling each, done the Nike way: the photo fills the slide, and a small line,
   the headline and a white pill button sit on the photo at the bottom left, with only a soft shade at the very bottom
   (no panels or boxes). Photo crops are set per screen size (`--pos`, `--tpos`, `--mpos`) so faces stay in the top part.
   - "free spirit 0%" + "Kaikki maku. Nolla prosenttia."
   - "Jokaiselle pöydän ääressä." + "Kuplia jouluun."
   - "Ei selityksiä. Vain kippis." + "Kaikki mukaan."
   - "Hyvä ilta. Parempi aamu." as a before / after split: Saturday night next to Sunday morning
   Dots and left / right arrows bottom right on the same row as the button (dots and pause only on phones), a small pause button, swipe and arrow keys, a new slide every 6 s,
   and no autoplay with `prefers-reduced-motion`.
2. **Social proof (Shopify style).** Left aligned: three round customer faces, five stars and
   "9,8/10 Woltissa · 50 000+ tyytyväistä asiakasta". Under it, "Yksinoikeudella": the 15 exclusive producer logos
   (French Bloom, Niets Co., Noughty, Prima Pavé, Varvaglione, So Jennie, Sonríe, Rebels 0.0%, Bella, Kuohu, Mejs, Nett,
   Beverfree, Winzer Krems, Arione) drifting right to left; hover pauses, drag or swipe by hand.
   - The score is Wolt's public rating (9.8/10 from about 20 ratings, Dec 2026). Swap in the Google rating if it has more reviews.
   - The three faces are crops from the site's own lifestyle photos, as placeholders. Use real customers (with their permission) on the live site.
   - The logos are cut from the store's own "Yksinoikeudella" logo wall image.
3. **Bestsellers.** The product row drifts slowly right to left; it pauses on hover,
   and the arrows, drag and swipe still move it by hand. Every card stays clickable.
4. **"Miksi alkoholiton?"** Six photos, one word each; each opens the shop already filtered.
5. **"Valmiina pöytään."** Five photos of the bottles in their setting (dinner, pool, snow, forest). Nike tile type on the photo, bottom left: product name small, one line as the title, and a one-tap "Osta" button with the price.
6. **Awards.** A logo-style marquee (New York Times, Michelin Guide, World Drinks Awards, Formula 1, NYISC, Michelin restaurants) that moves slowly left to right, with the winning drink under each logo. Pauses on hover; can be dragged or swiped. Sources below.
7. French Bloom spotlight.
8. **Three doors:** Löydä juomasi ("3 kysymystä. 30 sekuntia."), Joululahjat (days to Christmas), Sekoita itse ("Ilmaiset reseptit.").
9. Brand promise → 0% Club.

### Award sources (from the product descriptions in the Free Spirit store)
- Noughty Sparkling Chardonnay: The New York Times' best alcohol-free sparkling wine, 2023–2026.
- Noughty Sparkling Rosé: The New York Times' best alcohol-free sparkling rosé.
- Botaniets Original: gold at the World Drinks Awards, silver at the New York International Spirits Competition.
- French Bloom: official alcohol-free drinks partner of the Michelin Guide and Formula 1.
- Prima Pavé Blanc de Blancs: a favourite of Michelin Guide restaurants.
- So Jennie: keeps winning awards from leading international juries.

## Reframing
| Before | After | Why |
|---|---|---|
| A hero for one segment (hangovers) | 4 slides, one feeling each | Everyone sees themselves in the first 10 seconds |
| "Alcohol-free" as a lack | "Kaikki maku. Nolla prosenttia." | You get everything you want and leave out one thing |
| 17 € a bottle | "≈ 2,83 € / lasi" on wine and sparkling cards | Per-glass pricing makes premium feel small. It assumes 750 ml poured as 6 × 125 ml |
| One long page with everything | A short landing page + 6 sub-pages | One job per page, less to scan, every CTA has a clear destination |
| Generic founder line | The founder's own words on quality | Authority in her voice |

## Design system
- **Brand palette:** sampled from freespiritdrink.com. `--deep #152c2e` (header teal), `--ink #0f1a1b`, `--aqua #a7dddd`,
  `--aqua-soft #e6f7f7` (ice) and `--teal-text #11706f` (aqua darkened for AA text on light backgrounds).
- **Nike:** full-bleed editorial imagery, condensed uppercase display type (Anton), black pill CTAs,
  "shop by moment" rails, product-first cards with badges, and a header that hides on scroll.
- **Apple:** restraint and whitespace, a centred product spotlight (French Bloom), tile pairs with
  "Osta / Lue lisää ›" link pairs, big-number stats, a translucent blurred header and system font text.

## Psychological triggers (all honest, all based on real data)
| Trigger | Where |
|---|---|
| Emotional contrast / future self | Hero slide "Hyvä ilta. Parempi aamu." |
| Self-identification / inclusion | "Kaikki mukaan." slide and the "Miksi alkoholiton?" photos |
| Seasonal relevance | Christmas slide, gift countdown, sauna and celebration tiles |
| Price reframing | "≈ x € / lasi" on 750 ml wines and sparkling wines |
| Social proof | 50 000+ customers, Bestseller labels, the Suosituimmat rail |
| Authority | Top restaurants, Michelin Guide partner (French Bloom), press marquee, founder quote |
| Choice simplification + commitment | 3-question drink finder → 3 picks → "Lisää kaikki koriin"; catalogue shows 8 first |
| Goal gradient | Free-shipping progress bar in the cart, the toast and the quiz result |
| Gap-closer upsell (AOV) | The cart suggests the cheapest item that unlocks free shipping |
| Anchoring + decoy | 3 bundles; the featured middle one is dark; real strike-through prices |
| Loss aversion / savings | Real sale prices (So Jennie −29 %, Abstinence −50 %) and "Säästät" in the cart |
| Honest urgency | Countdown to Christmas Eve, plus the e-gift card arriving within 12 h |
| Reciprocity | Free cocktail recipes, each with an "Osta ainekset" one-click basket |
| Identity / belonging | "Alkoholiton – anteeksipyytelemättä", "Premium kuuluu kaikille.", "Ylpeästi alkoholiton", 0% Club |
| Endowment | The add-to-cart toast shows the bottle and the progress to free shipping |

## To confirm with the client before launch
- [ ] The real last order date for Christmas delivery: set `FS.XMAS_LAST_ORDER` in `js/data.js`.
- [ ] Real reviews or a Google rating. This is the biggest missing lift; none were invented.
- [ ] A newsletter incentive (for example −10 % on the first order) for 0% Club sign-ups.
- [ ] Checkout: the concept hands over to `?add-to-cart=`. A production build uses the WooCommerce
      Store API (`/wp-json/wc/store/v1/cart/add-item`) so the whole basket carries over.
- [ ] Wire `track()` (dataLayer) to GA4 and the Meta pixel.
- [ ] Lifestyle photos are AI concept images: the earlier sample plus new ones for the Christmas, inclusion,
      sauna and celebration photos (`assets/xmas|together|expecting|sauna-winter|nye.webp`). Replace them with a real shoot
      before launch. Product and store images belong to Free Spirit.
- [ ] Confirm every per-glass bottle is 750 ml (So Jennie included). The calculation is in `perGlass()` in `js/app.js`.
- [ ] Get Jenny Rostain's approval to use her quote on the homepage, and for the English translation.
- [ ] Confirm the wording of the "Yksinoikeudella" pillar (exclusive rights) with the client.
