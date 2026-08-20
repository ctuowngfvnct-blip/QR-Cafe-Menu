# OrderQR - Visual Menu & Order Translator for Coffee Shop

A zero-backend, client-side web application designed to bridge the communication gap between foreign customers and a non-English speaking coffee shop owner in Vietnam via a localized digital QR menu.

---

## 1. Project Background & Core Requirements

* **Target User & Context**: 
  * The shop owner is an elderly Vietnamese speaker with no English proficiency and limited tech literacy.
  * A large portion of customers are foreign tourists who do not speak Vietnamese.
* **Core Problem**:
  * Avoid order misunderstandings when customizing drinks (sweetness, ice, milk, packaging, special requests).
  * Eliminate complex tech hurdles for the owner (no management dashboard, no order notification hardware, no app installation).
* **Operational Workflow**:
  1. Customer scans a physical QR code at the shop entrance/table.
  2. Customer browses the menu in their preferred language (UI supports multi-language selection: English, Korean, Japanese, Chinese, French, Vietnamese).
  3. Customer selects drinks and customizes options (ice level, sugar level, milk alternatives, packaging, notes).
  4. Customer adds items to an in-memory cart (supports ordering multiple cups with individual drink options).
  5. The application generates a **Vietnamese Order Summary ("Order Ticket")**.
  6. Customer physically presents their phone screen to the shop owner.
  7. The owner reads the clear, large-text Vietnamese order and prepares the drinks.

---

## 2. Technical Architecture & System Constraints

* **Architecture**: Pure Static Web Application (Single Page Application / Single HTML File).
* **Backend / Database**: **None**. All state management (cart, language selection, customizations) lives entirely in client-side memory (`localStorage` optional).
* **Hosting**: Cloudflare Pages / Vercel / GitHub Pages (Free tier static hosting).
* **Domain Strategy**: Uses a custom root domain or subdomain to ensure physical QR codes remain valid indefinitely regardless of hosting migration.
* **Localization Strategy**:
  * **UI Text & Labels**: Pre-translated statically across supported languages.
  * **Drink Names & Descriptions**: Hand-crafted static translations with explanatory context (e.g., *"Bạc xỉu - Vietnamese condensed milk coffee with extra milk"*).
  * **Final Order Ticket**: **Always forced to 100% Vietnamese**, regardless of the user's selected language.
  * **Fallback**: Auto-detects browser locale, defaulting to English for unsupported languages.

---

## 3. Key UX & Safety Edge Cases

* **No Automatic Order Submission**: To prevent customers from submitting an order digitally and waiting passively without showing the screen, the final UI explicitly instructs the customer to present their phone.
* **Off-Menu Requests**: Provides a dedicated "Item not on menu" option that displays a fixed Vietnamese statement: *"Khách muốn gọi món không có trong menu, vui lòng hỏi trực tiếp nhân viên"* (Customer wants an off-menu item, please inquire directly).
* **Readability**: Large, high-contrast Vietnamese typography optimized for reading at arm's length.
* **Order Summary UI**: Styled visually like a physical paper receipt with perforated edges to anchor the mental model of presenting a physical receipt.

---

## 4. Current Repository State & Ongoing Refinement

### Existing Deliverable & Completed Enhancements
* `index.html`: Working single-file static menu prototype containing 32 items across 6 categories, extracted from the original A4 paper menu PDF.
* **Background & Branding**: Implemented a seamless, non-stretching custom textured paper background (`menu_paper` asset, `background-repeat: repeat`) for a comfortable viewing experience.
* **Instructional UI (`guide-banner`)**: Redesigned utilizing a "Torn Receipt Stub" concept. It features a stark white background (`#ffffff`) with high-contrast black ink (`#14100a`), dashed borders, and radial-gradient perforated edges for an authentic thermal receipt aesthetic.
* **Order Ticket Optimization**: 
  * **Visual Identifiers**: Added product thumbnails directly into the order ticket layout for instant visual recognition by the shop owner.
  * **Typography Scale**: Maximized font sizing and contrast on the final ticket (Titles: 22px, Items: 19px bold, Options: 15.5px bold with `#2d251e` dark ink) to ensure perfect legibility at arm's length.
* **Visual Category Cards Home Screen & Quick-Browse Flow**:
  * **Visual Orientation Entry Point**: Replaced initial text-only browsing with an image-rich 2-column Category Cards home grid upon QR scan. Each card displays a representative drink image, bilingual title, and total item count.
  * **Floating / Seamless Cutout Aesthetic**: Category cards share the exact same grid dimensions, aspect ratios, line dividers, and floating cutout aesthetic as item cards (`.card`), creating a 100% smooth, uniform visual transition when selecting a category.
  * **Curated 'All' & 'Best Sellers'**: Integrated dedicated "Tất cả món" (All items) and "Bán chạy" (Best sellers) cards for fast decision-making.
  * **Seamless Dual-Layer Navigation**: Tapping a category card transitions to the detailed item grid with a prominent "← Danh mục" back button, while retaining the horizontal chip bar for instant category switching without back-and-forth friction.
* **Modular Image Asset Directory (`images/`)**:
  * Extracted all inline base64 WebP images into a dedicated `images/` directory (e.g. `images/cf_den.webp`, `images/cf_sua.webp`).
  * Reduced `index.html` file size by ~94% (from ~506 KB down to ~35 KB) and enabled easy addition/removal of drink images.
* **Cross-Browser & Mobile Styling Fixes (iOS/Safari)**:
  * Added `color: inherit` and `-webkit-appearance: none` to `button` elements.
  * Explicitly applied `color: var(--ink)` to `.card` (drink titles) and `.back-btn` (back arrow) to prevent Safari on iOS from defaulting to blue link text styles.

### Active Design Refinements
1. **Menu Typography**:
   * Integrate monospace font family matching the physical print menu (`Dexford` font styling/fallback).
2. **Product Image Presentation (Main Menu)**:
   * Remove solid background cards (`#fbf...`) behind drink images in the browsing view.
   * Apply transparent/cutout image styling over subtle line dividers to mimic floating elements from the physical print design.

---

## 5. Breakfast Cross-Sell: Bò né (`Đồ ăn` Category)

### Business Context
* The shop is primarily a Korean/Japanese-inspired coffee house. A new breakfast item — **Bò né** (Vietnamese sizzling steak & eggs) — needs to be discoverable without breaking the restrained café aesthetic or overshadowing the coffee menu.
* Both UX variants below are implemented in parallel for A/B comparison with the shop owner.

### Menu Data Changes
* Add category **`Đồ ăn` / Food** as the **2nd chip** in the horizontal category bar (immediately after `Cà phê`).
* Add item **`bo_ne`**: `{ id:'bo_ne', cat:'food', vi:'Bò né', en:'Sizzling steak & eggs', price:55, fixed:true, hot:true, milk:false }` — uses placeholder image (same SVG fallback as other items without assets). **Price TBD** with owner.
* Default active category remains **`coffee`**.

---

### PA1 — Peek Chip + Accent Contrast (Von Restorff Effect)

**Goal:** Subtle visual salience on the `Đồ ăn` chip so it stands out in peripheral vision without a loud "NEW" badge.

| Element | Implementation |
|---|---|
| Chip order | `CATS` array: `coffee` → `food` (peek) → `matcha` → … |
| Accent border | `.cat-chip.peek` uses `border-color: var(--accent)` instead of `var(--line)` |
| Accent dot | `::after` pseudo-element — 5px circle, `background: var(--accent)`, top-right of chip |
| Active state | Peek styling suppressed when chip is `.active` (user already selected it) |
| Flag | `{ id:'food', vi:'Đồ ăn', peek:true }` on the category object |

**Files:** `index.html` — CSS block under `.cat-chip`, `CATS` array, chip render template in `render()`.

---

### PA2 — Contextual Cross-Sell Nudge (Coffee → Bò né)

**Goal:** After a customer adds any **coffee** drink, gently suggest Bò né — minimal, receipt-styled, non-blocking.

| Trigger | Condition |
|---|---|
| Item added | New cart line (not edit-save) with `item.cat === 'coffee'` |
| Cart state | `bo_ne` not already in cart |
| Dismissal | User tapped ✕ or accepted nudge — `crossSellDismissed` prevents repeat for session |

| UI | Implementation |
|---|---|
| Placement | Fixed strip **above** `.cart-bar` (only when cart is visible) |
| Aesthetic | `.cross-sell-nudge` — `var(--paper)` background, dashed `var(--line)` border, perforated edges (same radial-gradient technique as `.guide-banner`) |
| Copy (i18n) | `crossSellNudge` key in `T` — e.g. VI: *"Thêm Bò né cho bữa sáng trọn vị?"* + arrow CTA |
| CTA tap | Dismiss nudge → switch `activeCat` to `food` → open `bo_ne` item sheet |
| Dismiss (✕) | Set `crossSellDismissed = true`, hide nudge |

**Files:** `index.html` — CSS for `.cross-sell-nudge`, i18n strings, `state.showCrossSellNudge` / `state.crossSellDismissed`, logic in `confirmDraft()` + `bindTop()` / `render()`.

---

### Testing Checklist (Owner Review)
- [ ] **PA1:** On load, `Cà phê` is active; `Đồ ăn` chip shows accent border + dot; other chips unchanged.
- [ ] **PA1:** Tap `Đồ ăn` → grid shows Bò né; chip goes active (peek styling off).
- [ ] **PA2:** Add any coffee → nudge appears above cart bar.
- [ ] **PA2:** Tap nudge → Bò né sheet opens; nudge disappears.
- [ ] **PA2:** Dismiss ✕ → nudge does not reappear on subsequent coffee adds (same session).
- [ ] **PA2:** Add Bò né manually → nudge never shows.
- [ ] Order ticket still renders Bò né line in Vietnamese with correct price.

---

### PA2 Completion Status
* **Completed:** Receipt-style cross-sell nudge is now wired into the live cart flow.
* It appears after adding a new coffee line, only while Bò né is absent from the cart, and only until it is dismissed or accepted during the current session.
* The arrow CTA changes the active category to Food and opens the Bò né customization sheet. Dismissal and manually adding Bò né both hide the prompt without disturbing the main menu browse flow.
* Implementation points: `canShowCrossSellNudge()` guard, `state.showCrossSellNudge` / `state.crossSellDismissed`, `confirmDraft()` trigger, plus nudge bindings in `bindTop()`.

---

## 6. Development Tasks for Antigravity CLI Agent

When executing tasks in this codebase, adhere strictly to the following parameters:

1. **Maintain Zero-Backend Architecture**: Do not introduce server code, API dependencies, or external runtime databases unless explicitly requested.
2. **Preserve Single-File Integrity**: Keep the application self-contained in `index.html` (or inline styles/scripts) unless modularizing for build tooling.
3. **Strict Order Ticket Localization**: Ensure all order summary items, option strings, and instructional guidance in the ticket view remain strictly in Vietnamese.
4. **Mobile-First Responsive Layout**: Prioritize touch targets, smooth scrolling, and viewport readability on mobile browsers.