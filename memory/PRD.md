# Celesta Glow PRD

## Latest Update: April 26, 2026 (Three-Niche dashboard restructure)

### Brand colour
- `#22c55e` (Tailwind `green-500`) confirmed from celestaglow.com.

### Three-niche structure (Flipkart-style 3-pill switcher)
The site now has 3 top-level niches, switched via a sticky 3-pill bar above the brand bar:
1. **Anti-Aging** (`/`) — flagship Celesta Glow brand line (5 anti-aging products + Complete Kit + brand story).
2. **Skincare** (`/skincare`) — broader skincare niche home: hero, Bestsellers strip, Shop by Concern grid, Shop by Category, "free skin analysis" CTA.
3. **Cosmetics & Makeup** (`/cosmetics`) — makeup niche home: editorial hero, "The Makeup Edit" 4 sub-category tiles (Lipstick · Eye · Brow · Face), Bestsellers, Complete-the-Look CTA.

### Backend additions
- New collection `niches` with 3 entries (anti-aging / skincare / cosmetics) with accent colors + routes.
- Added `niche` field on every product. 5 products tagged anti-aging, 5 skincare, 7 cosmetics. Categories now 10 total (5 skincare + 5 cosmetics including new sub-cats: lipstick, eye-makeup, brow, face-makeup).
- 4 new sample makeup products: Matte Velvet Lipstick, Liquid Eyeliner, Volume Boost Mascara, Cream Blush Stick.
- API: `GET /api/niches`, `GET /api/products?niche=&category=&concern=`.
- Idempotent seed upserts new categories/concerns/products on every restart without resetting existing.

### Frontend additions
- `components/NicheSwitcher.js` — sticky-feel 3-pill bar (active pill uses niche accent gradient + tagline).
- `pages/SkincareHome.js` — cyan-themed niche home.
- `pages/CosmeticsHome.js` — rose-pink themed niche home with editorial 3-image hero collage.
- `components/ConcernCategoryHub.js` — `ShopByConcern`, `ShopByCategory` exported sections (used inside SkincareHome).
- `pages/ConcernCategoryPage.js` — shared component for `/concern/:slug` and `/category/:slug` (sub-category filter chips on concern pages, exports reusable `ProductCard`).
- New routes: `/skincare`, `/cosmetics`, `/concern/:slug`, `/category/:slug`.
- `PublicLayout.js` mounts `<NicheSwitcher />` above `<main>` so all 3 niches share it.

### Admin updates
- Sidebar link **Concerns & Categories** → `/admin/concerns` (tabbed UI for both, color-picker accent gradient editor for concerns, group dropdown for categories).
- AdminProducts edit form: **Niche dropdown** (Anti-Aging / Skincare / Cosmetics), **Category dropdown**, **multi-select Concern chips**.

### Trust-rich product card (used on Shop, Concern, Category, niche-home pages)
- Status ribbon (#1 Bestseller / Coming Soon / Dermatologist Tested)
- Discount + Hot chips, wishlist heart
- Hover zoom + green radial glow
- Rating row + score + review count
- Bold price + green SAVE ₹X
- WELCOME50 coupon banner
- Live "viewing" + animated stock progress bar + "X+ sold this week"
- Gradient green CTA with arrow micro-animation
- Trust footer (Free ship · 30-day · COD)

### Combo deal cards (Shop page)
- Image-led split layout (image | details)
- Badges + savings ribbon + 4.9★ rating + 5k+ kits sold
- Mini product pills showing what's inside
- Big bold price + "ADD KIT" gradient CTA

## Pending / Backlog

### P1
- Apply trust-card pattern to ProductDetailPage hero
- Mobile bottom-nav (Home / Categories / Account / Cart) — Flipkart-style
- Replace placeholder Unsplash photos with real packaging shots
- Currently `/` (Anti-Aging niche) shows full catalog products in its bestsellers — could filter to niche=anti-aging only

### P2
- Order Success page Meta Pixel + Google Ads conversion ID wiring
- Multi-product email confirmation template
- Polish About page, Blog page, Skin Analysis flow

### P3 — Growth
- Personalized "For You" home strip (last-viewed concerns from localStorage)
- Customer referral program (₹50/referral)
- Wishlist persistence
- Stock-out / Waitlist signup
- Subscribe & Save (monthly auto-reorder)
- Customer video testimonials

## Credentials
- Admin: password `celestaglow2024` at `/admin`
- Employees: `orderteam`/`VclhxCbJ`, `testadmin`/`TestPass123` at `/employee/login`

## Architecture
- React + FastAPI + MongoDB
- Brand color: `#22c55e` (Tailwind green-500)
- Collections: `products` (extended with `niche`, `concerns[]`, `category`), `concerns`, `categories`, `niches`, `combos`, `coupons`, etc.
- Idempotent seed runs on startup (`concerns_seed.run_concerns_seed`)

## Mocked / placeholder
- Razorpay test keys, SMTP credentials, Delhivery, WhatsApp, Emergent LLM key all use dummy values.
- Sample product images are Unsplash placeholders.
