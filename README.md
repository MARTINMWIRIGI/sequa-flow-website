# SequaFlow Website

Corporate website for **SequaFlow** by **Sequa Limited** (`https://sequaflow.com/`), presenting school transport management (**Maya**), transport operations, fleet management, fleet fuel management, **SequaPass** visitor management, smart security systems, and business automation in Kenya and East Africa.

## Technology Stack

- **Runtime**: Node.js 22 + Express 5 (`server.js`)
- **Templates**: Server-side EJS (`views/`) preserving the original Bootstrap theme (`public/css/`)
- **Structured Data & Content Store**: `data/siteData.js`
- **Portal Auth**: Session cookies + `bcryptjs` (`/login`, `/register`, `/dashboard`)

## Local Development

1. Install dependencies: `npm install`
2. Verify syntax and lint: `npm run build && npm run lint`
3. Start the server: `npm run dev` (listens on `http://0.0.0.0:3000`)

## Public & Portal Routes

- `/` — Homepage
- `/about` (`301` from `/about-us`) — About Sequa Limited & SequaFlow
- `/solutions` — All 7 SequaFlow solutions
- `/solutions/maya-school-transport-management-system` — Maya School Transport Management System
- `/solutions/transport-management-system` — Transport Management System
- `/solutions/fleet-management-system` — Fleet Management System
- `/solutions/fleet-fuel-management-system` — Fleet Fuel Management System
- `/solutions/visitor-management-system` — SequaPass Visitor Management System
- `/solutions/smart-security-systems` — Smart Security Systems
- `/solutions/business-automation` — Business Automation and Smart Solutions
- `/industries` — Industries Served
- `/resources` & `/resources/:slug` — Operational Guides & Blog
- `/contact` — Consultation Form (`POST /assets/mail/contact.php`, `POST /contact`)
- `/privacy-policy`, `/terms-and-conditions`, `/sitemap.xml`, `/robots.txt`, `/health`
- `/login`, `/register`, `/dashboard` — Client Portal (demo login: `demo@sequaflow.com` / `password`)
