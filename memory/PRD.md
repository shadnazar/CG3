# Celesta Glow PRD

## Latest Update: April 26, 2026 (Niche/Concern-based revamp)

### Brand colour normalisation (matches celestaglow.com)
- Brand green is `#22c55e` (Tailwind `green-500`); globally swapped from the old `emerald-*` family. Logo, hero, ribbons, CTAs, panels, badges and chips now match the live site exactly.

### Niche / Problem-based skincare restructure
- **Backend** (`/app/backend/concerns_seed.py`, `/app/backend/routes/concerns.py`):
  - 8 skin **concerns** seeded: Anti-Aging, Acne & Blemishes, Pigmentation, Dullness, Dark Circles, Dryness, Oily Skin, Sensitive Skin (each with accent color, image, tagline, description).
  - 6 **categories** seeded: Cleansers, Serums, Moisturizers & Creams, Sunscreens, Eye Care, Cosmetics & Makeup (group: skincare/cosmetics).
  - 8 new sample products added with Unsplash images: Vitamin C Glow Serum, Acne Control Spot Gel, Hydra-Boost Toner, Niacinamide Pore Serum, Daily Moisturizer, Lip & Cheek Tint, Tinted Lip Balm SPF 15, Brow Definer Pencil.
  - Existing 5 products backfilled with `concerns[]` arrays.
  - Public API: `GET /api/concerns`, `GET /api/concerns/:slug`, `GET /api/categories`, `GET /api/categories/:slug`. Admin CRUD: `/api/admin/concerns/*`, `/api/admin/categories/*`.

- **Frontend** Homepage now leads with Flipkart-inspired flow:
  1. Hero carousel (existing banners, image-led)
  2. **Horizontal concern tabs strip** (`ConcernCategoryHub.js`) — For You / Anti-Aging / Acne / Pigmentation / Dullness / Dark Circles / Dryness / Oily / Sensitive (scrollable circular avatars)
  3. Existing intro/featured (kept)
  4. **Shop by Concern** premium tile grid — each tile uses concern's accent gradient + image + icon chip + Shop now CTA
  5. **Shop by Category** routine builder (Cleanser / Serum / Moisturizer / Sunscreen / Eye Care) + dedicated rose-pink **Cosmetics & Makeup** strip with the 3 makeup sub-tiles
  6. Existing combo/kit/bestseller/FAQ/etc. sections

- **New pages**:
  - `/concern/:slug` and `/category/:slug` → `pages/ConcernCategoryPage.js` (shared component, mode prop). Hero uses concern's accent color, sub-category filter chips on concern pages, exports a reusable `ProductCard` used everywhere.

- **Shop page combo cards** redesigned — image-led split layout, badges, savings ribbon, rating/sold count, mini product pills (what's inside), big bold price + green CTA "ADD KIT".

- **Product cards** (Shop + ConcernPage + CategoryPage): trust-rich design with status ribbon (#1 Bestseller / Coming Soon / Dermatologist Tested), discount + Hot chips, wishlist, hover zoom, rating + review count, big price + SAVE ₹X, WELCOME50 coupon banner, live "viewing" + animated stock progress bar, gradient green CTA, trust footer (Free ship · 30-day · COD).

### Admin Panel updates
- New page `/admin/concerns` (`pages/admin/AdminConcerns.js`) — tabbed UI for Concerns + Categories, list cards with active toggle, modal editor with all fields (slug, name, tagline, icon, image URL preview, description, accent colors via color picker, sort order, active toggle, group).
- New sidebar link "Concerns & Categories" in admin dashboard.
- `AdminProducts` edit form extended with **Category dropdown** + **multi-select Concern chips** for assigning each product to its concerns and category.

## Pending / Backlog

### P1
- Rich `ProductDetailPage` upgrade (apply same trust pattern to PDP hero)
- Cart cross-sell strip using same ProductCard component
- Mobile bottom-nav (Home / Shop / Categories / Account / Cart) — Flipkart-style
- Replace placeholder Unsplash photos with real packaging shots
- Preserve "scroll progress" on horizontal concern tabs

### P2
- Order Success page Meta Pixel + Google Ads conversion ID wiring
- Multi-product email confirmation template
- Polish About page, Blog page, Skin Analysis flow

### P3 — Growth
- Customer referral program (₹50 / referral)
- Wishlist functionality
- Stock-out / Waitlist signup
- Customer video testimonials
- Subscribe & Save (monthly auto-reorder)

## Credentials
- Admin: password `celestaglow2024` at `/admin`
- Employees: `orderteam`/`VclhxCbJ`, `testadmin`/`TestPass123` at `/employee/login`

## Architecture
- React (frontend) + FastAPI (backend) + MongoDB
- Brand color: `#22c55e` (Tailwind green-500)
- New collections: `concerns`, `categories`
- Products extended with `concerns: string[]` and `category: string` referencing the new collections
- Idempotent seed runs on startup (`concerns_seed.run_concerns_seed`)

## Mocked / placeholder
- Razorpay test keys, SMTP credentials, Delhivery, WhatsApp, Emergent LLM key all use dummy values — replace before production.
