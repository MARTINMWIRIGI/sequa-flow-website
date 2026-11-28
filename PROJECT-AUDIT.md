# SequaFlow Website — Project Audit (`PROJECT-AUDIT.md`)

## 1. Architecture & Runtime Overview
- **Original Repository**: `MARTINMWIRIGI/sequa-flow-website` (originally Laravel 12 + PHP 8.2 + Blade + Inertia/React starter).
- **Current Runtime Architecture**: Migrated to **Node.js 22 + Express 5 + EJS** (`server.js`) running on port `3000` (`0.0.0.0`), preserving all public marketing routes, static assets under `public/`, contact submission handling, and authentication/dashboard routes with in-memory stores.
- **Frontend Rendering**: Server-side EJS templates under `views/` with static assets served from `public/` (`public/css/`, `public/js/`, `public/img/`, `public/images/`, `public/fonts/`).

## 2. Existing Routes & Controllers
- `GET /` -> Homepage (`views/home.ejs`)
- `GET /about` -> About page (`views/about.ejs`)
- `GET /products` -> Services/Solutions overview (`views/services.ejs`)
- `GET /services` -> Platforms overview (`views/products.ejs`)
- `GET /partners` -> Partners page (`views/partners.ejs`)
- `GET /contact` -> Contact page (`views/contact.ejs`)
- `POST /assets/mail/contact.php` & `POST /contact` -> Contact form submission handler
- `GET /solutions/*` -> Partial solution detail pages (`maya`, `transport`, `fleet`, `sequapass`, `security`, `automation`)
- `GET /login`, `POST /login`, `GET /register`, `POST /register`, `POST /logout`, `GET /dashboard` -> Session-based portal routes using `cookie-parser` and `bcryptjs`

## 3. Identified Issues & Gaps Requiring Redesign
1. **Fragmented Dual Design System**:
   - The core pages (`/`, `/about`, `/products`, `/services`, `/partners`, `/contact`) currently use an older third-party "Agrica" agricultural Bootstrap template (`public/css/style.css`, `style_1.css`) containing unrelated leftover copy (e.g., `"Let us plant trees"`, `"Custom Farming Solutions"`, `"Farmer Training"` in `about.ejs`, and `agrica-preloader` references).
   - Meanwhile, `public/css/sequaflow-redesign.css` and `views/solutions/*` use a separate stylesheet with inconsistent layout, minimal content, and unlinked navigation.
2. **Navigation & Information Architecture**:
   - Current header links (`Home`, `About Sequa`, `Solutions`, `Platforms`, `Partners`, `Contact`) do not match the required IA (`Home`, `About Us`, `Solutions` dropdown with all 7 solutions, `Industries`, `Resources`, `Contact Us`, plus `"Request a Consultation"` CTA).
   - `/products` and `/services` are inverted in the legacy route mapping and need clean, intuitive URLs plus backward-compatible 301 redirects / preserved routes.
3. **Missing Core Pages & Features**:
   - Missing dedicated **Fleet Management System** (`/solutions/fleet-management-system`) separate from **Fleet Fuel Management System** (`/solutions/fleet-fuel-management-system`).
   - Missing **Industries** (`/industries`) and **Resources / Blog** (`/resources`, `/resources/:slug`) sections.
   - Missing **Privacy Policy** (`/privacy-policy`) and **Terms and Conditions** (`/terms-and-conditions`).
   - Missing unified **Request a Consultation / Demo** conversion flow wired to the existing backend contact endpoint.
4. **Visual Identity & Brand Consistency**:
   - `public/img/logo.png` contains a legacy `"VISITOR MANAGEMENT SOLUTION"` subtitle that narrows SequaFlow's broader brand positioning (`"Making homes and businesses safer and smarter."`).
   - Mixed typography, inconsistent shadows, and pill clutter (`platform-pill`, `visual-chip`) need to be replaced with a clean, restrained corporate design system (`Manrope` + `DM Sans`, deep navy `#071b35`, rich blue `#1268d5`, clean white/slate surfaces, restrained warm amber/emerald action accents).
5. **Technical & On-Page SEO Gaps**:
   - `public/robots.txt` lacks a `Sitemap:` directive and `/sitemap.xml` does not exist.
   - Legacy pages share duplicate `<title>` / `<meta>` descriptions and lack `canonical` URLs, `WebSite` / `Organization` / `BreadcrumbList` / `FAQPage` / `Article` JSON-LD structured data.
   - Missing `404` page and proper `301` redirects from legacy URLs.
6. **Preservation Commitment**:
   - Preserve `server.js` Express + EJS architecture, `POST /assets/mail/contact.php` and `POST /contact` handlers, `GET /health`, and `/login`, `/register`, `/logout`, `/dashboard` portal routes.
   - Preserve verified contact details (`sales@sequaflow.com`, `0141 927 800`, `0141 927 796`, `0141 927 798`, Ruiru & Kiambu Road offices, `https://sequaflow.com/`) without fabricating unverified client names or metrics.
