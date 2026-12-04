# Free Spirit: high-conversion storefront concept

Open `index.html` in a browser. It is static (HTML/CSS/JS) and needs no build step.
All products, prices and claims come from freespiritdrink.com (Store API, Dec 2026).

## Languages
Finnish is in the HTML, which is good for SEO and works without JS. English lives in `js/i18n.js`:
- `FS.EN.text` is keyed by each block's Finnish text.
- `FS.EN_P` holds the product copy.
- `FS.UI` holds the cart, quiz and toast strings.

The FI/EN switch sits in the header and the mobile menu. The choice is remembered. On a first visit,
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

## Page flow (feeling first, then products)
1. **Hero slideshow.** Four slides, one feeling each:
   "Kaikki maku. Nolla prosenttia." → "Kuplia jouluun." → "Kaikki mukaan." → "Hyvä ilta. Parempi aamu."
   Nike-style progress tabs, a new slide every 6 s, a pause button, swipe and arrow keys, and no autoplay with `prefers-reduced-motion`.
2. Trust strip: four facts, one line each.
3. Bestsellers. Cards show one label, the name, the type and the price (plus ≈ € / lasi). No descriptions.
4. **"Mikä on sinun syysi?"** Six photos, one word each: Odotat. Treenaat. Saunot. Kokkaat. Juhlit. Haluat vain.
   Each one opens the matching drinks.
5. French Bloom spotlight → two product tiles.
6. Brand promise: "Premium kuuluu kaikille." with three ticks.
7. Drink finder (3 questions, no emojis) → bundles → Christmas gifts.
8. All drinks: the 8 most popular first, then a "Näytä kaikki" button.
9. Press → cocktails → store and tastings → founder quote → 0% Club → B2B.

Cut in this round, because they repeated other blocks: the manifesto image band, the moments rail, the numbers row,
the spotlight fact row, the quiz bullets, two hero slides and every eyebrow and sub-line that only restated its headline.

## Reframing
| Before | After | Why |
|---|---|---|
| A hero for one segment (hangovers) | 4 slides, one feeling each | Everyone sees themselves in the first 10 seconds |
| "Alcohol-free" as a lack | "Kaikki maku. Nolla prosenttia." | You get everything you want and leave out one thing |
| 17 € a bottle | "≈ 2,83 € / lasi" on wine and sparkling cards | Per-glass pricing makes premium feel small. It assumes 750 ml poured as 6 × 125 ml |
| 27 products in one block | 8 bestsellers + "Näytä kaikki" | Less choice overload |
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
| Self-identification / inclusion | "Kaikki mukaan." slide and the "Mikä on sinun syysi?" photos |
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
