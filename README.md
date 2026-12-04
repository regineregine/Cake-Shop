# Whisk & Reverie — Artisan Cake Studio

*Sweet moments, beautifully crafted.*

A full-stack cake shop: an editorial storefront where customers browse, design and order celebration cakes, and a
private studio where the team runs the catalogue, orders and payments.

- **Frontend:** React 19, Vite 7, Tailwind CSS 4, Motion, React Router 7 (`frontend/`)
- **Backend:** Laravel 12 JSON API with Sanctum tokens (`backend/`)
- **Database:** SQLite for local development, PostgreSQL (Supabase) in production; MySQL also works
- **Hosting:** two Vercel projects, see [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)

## What's inside

**Storefront (23 pages).** Home, shop (search, category, price, occasion and flavour filters, sort), product detail,
Design Studio (cake builder), occasions, collections, wishlist, bag, checkout, order confirmation, order tracking,
account (overview, orders, saved designs, moodboard, celebrations, profile), sign in, register, forgot/reset password,
about, contact, FAQ, delivery & pickup, privacy, terms and a 404 page.

**Signature tools.**

- **Design Your Dream Cake:** shape, size, layers, flavour, filling, frosting, palette, decoration, toppings, message,
  occasion, date, instructions and a reference photo. Price updates live, and the preview is clearly labelled as
  illustrative. A review step leads to add to bag or a quote request.
- **Find Your Perfect Cake:** a six-question quiz that recommends cakes with reasons.
- **Moodboard:** pin cakes, palettes, notes and your own photos.
- **Celebration Planner:** save birthdays and anniversaries, with countdowns and cake ideas.
- **Flavour Discovery, Size & Serving Guide, and Gift a Cake:** gift a cake with a recipient, a card message,
  wrapping, a hidden price and scheduling.

**Studio (`/studio`, admins only).**

- Dashboard and reports built from live order data.
- Orders: status, payment verification, schedule, receipts, and custom requests with reference images.
- Products, with sizes, flavours, photos, availability and customisation options; categories and inventory.
- Customers, vouchers, review moderation and contact messages.
- Website content, business settings and payment details.
- Destructive actions always ask for confirmation.

**Money and payments.** Prices are in Philippine pesos, and the server recalculates every price; client-sent prices
are ignored. Customers can choose cash on delivery or pickup, GCash, Maya or bank transfer. **No online payment is
processed.** For e-wallets and bank transfer, the customer pays outside the site and enters a reference number. The
order is then marked *pending verification* until an admin checks the account and marks it paid. To add a real payment
gateway later, you need a provider account and credentials.

**Demo content.** The catalogue (61 cakes in 16 categories), prices, reviews and demo orders are sample data.
Sample reviews are labelled "Sample" on the site, and demo orders use `@example.com` customers. Photos are Unsplash
placeholders, credited in [IMAGE_CREDITS.md](IMAGE_CREDITS.md).

## Run it locally

Requirements: PHP 8.2+ with `pdo_sqlite` (and `pdo_pgsql` for Postgres), Composer, and Node 20+.

```bash
# 1. API
cd backend
composer install
cp .env.example .env              # then set ADMIN_EMAIL and ADMIN_PASSWORD (12+ characters)
php artisan key:generate
touch database/database.sqlite    # PowerShell: New-Item database/database.sqlite
php artisan migrate --seed        # catalogue, settings, admin account, demo orders
php artisan serve --port=8000

# 2. Storefront (second terminal)
cd frontend
npm install
npm run dev                       # http://localhost:3000; /api is proxied to :8000
```

Sign in at `/login` with the admin email and password from `backend/.env` and open `/studio`. Registered customers are
always created with the customer role; there is no way to promote yourself through the API.

Password-reset emails use `MAIL_MAILER=log` by default, which writes them to `backend/storage/logs/laravel.log`.
Configure SMTP (or another mailer) in `.env` to send real email.

## Tests and checks

```bash
cd backend  && php artisan test   # 16 feature tests: pricing, vouchers, payments, roles, uploads, studio API
cd frontend && npm run lint       # ESLint, including React hooks rules
cd frontend && npm run build      # also generates sitemap.xml and robots.txt
```

## Security notes

- Passwords are hashed with bcrypt. Sign-in, registration, orders and uploads are rate-limited.
- Admin routes require a Sanctum token **and** the `admin` role.
- Uploads accept JPEG, PNG or WebP only, at most 3 MB and between 100 and 8000 px. They are re-validated server side
  and stored in the database, so serverless hosting never needs a writable disk.
- Product image URLs must be uploaded files or `https` links.
- Secrets live only in environment variables. Never commit `.env`. Both apps ship an `.env.example` with no real
  values.
- **Rotate the old database password.** An earlier commit of `backend/.env.example` contained a real-looking
  database password, and git history still holds it. If that password was ever used anywhere, change it.

## Project structure

```
backend/
  app/Http/Controllers/   public API, account and Admin/* controllers
  app/Services/           PricingService, OrderService (server-side totals)
  database/data/          catalog.json: the seeded catalogue
  api/index.php           Vercel serverless entry
frontend/
  src/pages/              storefront pages, account/, info/, studio/ (admin)
  src/components/         layout, ui kit, shop, builder (cake preview)
  scripts/generate-seo.mjs  sitemap.xml + robots.txt at build time
docs/DEPLOYMENT.md        Vercel + Supabase guide
IMAGE_CREDITS.md          every photo, photographer and licence
```
