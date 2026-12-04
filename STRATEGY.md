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

## Design system
- **Nike:** full-bleed editorial imagery, condensed uppercase display type (Anton), black pill CTAs,
  "shop by moment" rails, product-first cards with badges, and a header that hides on scroll.
- **Apple:** restraint and whitespace, a centred product spotlight (French Bloom), tile pairs with
  "Osta / Lue lisää ›" link pairs, big-number stats, a translucent blurred header and system font text.

## Psychological triggers (all honest, all based on real data)
| Trigger | Where |
|---|---|
| Emotional contrast / future self | Hero "Sama ilta. Parempi aamu." (Saturday 23.40 → Sunday 07.15) |
| Social proof | 50 000+ customers, Bestseller badges, "Mitä Suomi juo nyt" ranking |
| Authority | Star restaurants, Michelin Guide & F1 partner (French Bloom), press marquee |
| Choice simplification + commitment | 3-question drink finder → 3 picks → "Lisää kaikki koriin" |
| Goal gradient | Free-shipping progress bar in the cart, the toast and the quiz result |
| Gap-closer upsell (AOV) | The cart suggests the cheapest item that unlocks free shipping |
| Anchoring + decoy | 3 bundles; the featured middle one is dark; real strike-through prices |
| Loss aversion / savings | Real sale prices (So Jennie −29 %, Abstinence −50 %) and "Säästät" in the cart |
| Honest urgency | Countdown to Christmas Eve, plus the e-gift card arriving within 12 h |
| Reciprocity | Free cocktail recipes, each with an "Osta ainekset" one-click basket |
| Identity / belonging | "Ylpeästi alkoholiton", 0% Club |
| Endowment | The add-to-cart toast shows the bottle and the progress to free shipping |

## To confirm with the client before launch
- [ ] The real last order date for Christmas delivery: set `FS.XMAS_LAST_ORDER` in `js/data.js`.
- [ ] Real reviews or a Google rating. This is the biggest missing lift; none were invented.
- [ ] A newsletter incentive (for example −10 % on the first order) for 0% Club sign-ups.
- [ ] Checkout: the concept hands over to `?add-to-cart=`. A production build uses the WooCommerce
      Store API (`/wp-json/wc/store/v1/cart/add-item`) so the whole basket carries over.
- [ ] Wire `track()` (dataLayer) to GA4 and the Meta pixel.
- [ ] Lifestyle photos are AI concept images from the earlier sample. Product and store images belong to Free Spirit.
