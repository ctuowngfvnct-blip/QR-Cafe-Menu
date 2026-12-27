# na café — QR menu & order translator

A static web menu for a small Korean/Japanese-style café in Vietnam. Customers scan a QR code, build an order in their own language, then **show their phone** to the owner, who reads the order in Vietnamese.

- **The owner** is an elderly Vietnamese speaker who does not speak English and is not comfortable with technology. She needs no app, dashboard or login.
- **Customers** are often foreign tourists. The interface comes in 6 languages: vi, en, ko, ja, zh, fr.
- **No backend, no build step, no dependencies.** Double-click `index.html` to run it.

## Flow

```
#/  home ──► #/coffee ──► #/coffee/cf_den ──► #/cart ──► #/ticket
    categories   drinks      options sheet       review      Vietnamese ticket
```

The address after `#` says where the customer is, so the phone's Back button works. The cart survives a reload and is forgotten when the tab closes (`sessionStorage`).

## Codebase

| File | What is in it | Edit it when |
|---|---|---|
| `index.html` | Empty shell that loads the files below | Almost never |
| `js/menu.js` | Categories, items, prices, the suggested dish | The menu changes |
| `js/i18n.js` | Every sentence, in 6 languages | Wording changes |
| `js/store.js` | Language, cart, totals, saving to `sessionStorage` | Order logic changes |
| `js/views.js` | Functions that turn data into HTML, one per screen | A screen's content changes |
| `js/app.js` | Address handling and taps | Behaviour changes |
| `styles.css` | All styling; colours are at the top | The look changes |
| `images/` | Drink cutouts (`.webp`), ink drawings (`.svg`), paper texture | Photos change |

The scripts are plain `<script>` tags rather than ES modules, because modules do not load when the file is opened by double-click. Their order in `index.html` matters.

### Common edits

- **Price or name:** edit the item's line in `js/menu.js`.
- **Photo:** put a transparent `.webp` (about 300 px tall) in `images/`, then set the item's `img` to its file name.
- **New item:** copy a line in `ITEMS`, give it a new `id`, and choose its `options`.
- **Wording:** find the key in `js/i18n.js` and change the language you need.
- **Suggest another dish, or none:** change `SUGGESTED_ITEM` in `js/menu.js` (`null` turns it off).

## Rules to keep

1. **The ticket is always in Vietnamese,** whatever language the customer picked.
2. **Never imply the order was sent.** The last screen must tell the customer to show the phone.
3. **Ticket text stays large and high-contrast.** Anything that differs from the usual recipe is bold.
4. **No backend** unless there is a real need for one.

## Decision: how bò né is presented

The café now sells one food item, bò né (sizzling beef and eggs). Many customers pick a coffee and stop, so they never see it. Leading with food would misrepresent a coffee shop.

**Decision: bò né is a suggestion, not a category.** It appears at two points every customer passes:

1. **Home, above the categories:** one quiet line with an ink drawing, seen before choosing a drink. Coffee is still the first category.
2. **Cart, below the chosen drinks:** the same line with a one-tap Add button, at the moment the customer checks whether the order is complete.

Both disappear once bò né is in the cart. It is also listed under "All items".

| Rejected | Why |
|---|---|
| Food chip first and active | The first thing shown defines the shop, so it would read as a restaurant |
| Food chip first, coffee active | Easy to skip, and a category holding one item is a dead end |
| Floating prompt after adding a coffee (the August version) | Covered the menu, had to be dismissed, and missed anyone who chose matcha or juice |

If the café reaches three or more dishes, add a `food` entry to `CATEGORIES`.

## Progress

### December 2026: clean-up and bò né
- [x] Split the single-file script into `js/` by responsibility
- [x] Remove duplicates and leftovers: base64 texture in the CSS, `PLAN.md`, the `*ForIntern` copies
- [x] Fix the bugs found while reviewing:
  - Cards in one row sat at different heights
  - Bò né showed a coffee cup and offered straws and ice
  - A whole coconut asked for sugar and ice levels
  - Contradictory choices were allowed ("no straw" with "extra straw", "no ice" with "ice on the side")
  - The phone's Back button left the site and lost the order
  - Editing a line from the cart did not return to the cart
  - The selected category chip was off-screen
  - "70%" on the ticket did not say 70% of what
  - Pinch-to-zoom was blocked
- [x] Bò né suggestion on home and in the cart, replacing the floating prompt
- [x] Test the full order flow in all 6 languages

### Before going live
- [ ] Confirm the bò né price with the owner (55k is a placeholder)
- [ ] Confirm whether bò né is sold all day or only in the morning
- [ ] Check usage rights for the drink photos: some came from the web, e.g. a citypng.com watermark on the avocado smoothie source
- [ ] Real photos for bò né, sữa chua đá and sữa chua hạt đát
- [ ] Try it on a real iPhone and a real Android phone
- [ ] Put it on the final domain, then print the QR code

### Later
- [ ] Item and category names in Korean, Japanese, Chinese and French (only Vietnamese and English today)
