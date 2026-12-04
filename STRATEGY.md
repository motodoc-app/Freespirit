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

## Page flow (sizzle first, then steak)
1. **Hero slideshow.** Six slides, one emotion each, so every visitor finds a slide for themselves:
   Free Spirit 0 % (brand) → Christmas → "Kaikilla on paikka pöydässä" (inclusion) → "Sama ilta. Parempi aamu." → winter sauna → New Year / Dry January.
   It has Nike-style labelled progress tabs and auto-advances every 7 s. It pauses on hover over the copy, on keyboard focus, when off-screen and
   when the tab is hidden. There is a visible pause/play button (WCAG 2.2.2), swipe and arrow keys, and no autoplay with `prefers-reduced-motion`.
2. Trust strip (brand ice).
3. **"Sinun syysi. Sinun lasisi."** An 8-tile reason mosaic: Odotat, Ajat kotiin, Treenaat, Nukut paremmin, Isännöit,
   Pidät tauon, Rakastat viiniä, and "Ei syytä. Haluat vain." Each tile pre-filters the catalogue or opens the finder.
4. Bestsellers → French Bloom spotlight → tile pair.
5. **Brand band** (deep teal, outlined 0%): premium is a basic right, three pillars, numbers.
6. Moments rail → drink finder → bundles → Christmas gifts → catalogue → manifesto → press → cocktails → store → founder → club → B2B.

## Reframing
| Before | After | Why |
|---|---|---|
| A hero for one segment (hangovers) | 6-slide hero, one emotion each | Everyone sees themselves in the first 10 seconds |
| "Alcohol-free" as a lack | "Alkoholiton. Anteeksipyytelemättä." | Pride and identity instead of apology |
| 17 € a bottle | "≈ 2,83 € / lasi" on wine and sparkling cards | Per-glass framing makes premium feel small; it assumes 750 ml at 6 × 125 ml |
| Generic founder line | The founder's real quote on quality | Authority and conviction in her own words |
| Christmas red | Brand teal and aqua throughout | One recognisable Free Spirit look |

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
| Emotional contrast / future self | Hero slide "Sama ilta. Parempi aamu." (Saturday 23.40 → Sunday 07.15) |
| Self-identification / inclusion | Hero slides for different lives and the "Sinun syysi" mosaic: no explanations needed |
| Seasonal relevance | Christmas, winter sauna and New Year / Dry January slides |
| Price reframing | "≈ x € / lasi" on 750 ml wines and sparkling wines |
| Social proof | 50 000+ customers, Bestseller badges, "Mitä Suomi juo nyt" ranking |
| Authority | Star restaurants, Michelin Guide & F1 partner (French Bloom), press marquee |
| Choice simplification + commitment | 3-question drink finder → 3 picks → "Lisää kaikki koriin" |
| Goal gradient | Free-shipping progress bar in the cart, the toast and the quiz result |
| Gap-closer upsell (AOV) | The cart suggests the cheapest item that unlocks free shipping |
| Anchoring + decoy | 3 bundles; the featured middle one is dark; real strike-through prices |
| Loss aversion / savings | Real sale prices (So Jennie −29 %, Abstinence −50 %) and "Säästät" in the cart |
| Honest urgency | Countdown to Christmas Eve, plus the e-gift card arriving within 12 h |
| Reciprocity | Free cocktail recipes, each with an "Osta ainekset" one-click basket |
| Identity / belonging | "Alkoholiton. Anteeksipyytelemättä.", "Premium on perusoikeus.", "Ylpeästi alkoholiton", 0% Club |
| Endowment | The add-to-cart toast shows the bottle and the progress to free shipping |

## To confirm with the client before launch
- [ ] The real last order date for Christmas delivery: set `FS.XMAS_LAST_ORDER` in `js/data.js`.
- [ ] Real reviews or a Google rating. This is the biggest missing lift; none were invented.
- [ ] A newsletter incentive (for example −10 % on the first order) for 0% Club sign-ups.
- [ ] Checkout: the concept hands over to `?add-to-cart=`. A production build uses the WooCommerce
      Store API (`/wp-json/wc/store/v1/cart/add-item`) so the whole basket carries over.
- [ ] Wire `track()` (dataLayer) to GA4 and the Meta pixel.
- [ ] Lifestyle photos are AI concept images: the earlier sample plus new ones for the Christmas, inclusion,
      winter sauna and New Year slides (`assets/xmas|together|expecting|sauna-winter|nye.webp`). Replace them with a real shoot
      before launch. Product and store images belong to Free Spirit.
- [ ] Confirm every per-glass bottle is 750 ml (So Jennie included). The calculation is in `perGlass()` in `js/app.js`.
- [ ] Get Jenny Rostain's approval to use her quote on the homepage, and for the English translation.
- [ ] Confirm the wording of the "Yksinoikeudella" pillar (exclusive rights) with the client.
