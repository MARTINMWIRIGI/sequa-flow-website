# Brand and Design System (`BRAND-AND-DESIGN-SYSTEM.md`)

## 1. Brand Identity
- **Legal Entity**: Sequa Limited (`https://sequaflow.com/`)
- **Brand Name**: SequaFlow
- **Official Tagline**: *"Making homes and businesses safer and smarter."*
- **Positioning**: Practical technology platforms helping Kenyan and East African schools, transport operators, commercial properties, and businesses improve visibility, safety, coordination, and operational control.
- **Verified Contact Channels**:
  - Email: `sales@sequaflow.com`
  - Call / WhatsApp: `0141 927 800` (Primary CTA), `0141 927 796`, `0141 927 798`
  - Ruiru Office: `Jacaranda Plaza, 2nd Floor, Ruiru`
  - Kiambu Road Office: `Elroy Hub, Kiambu Road (Opposite Five Star Estate)`

## 2. Preserved Visual Theme & Design Language
Per project direction, the website preserves the original Bootstrap + template visual system (`public/css/bootstrap.min.css`, `public/css/style_1.css`, `public/css/validnavs.css`, `public/css/unit-test.css`, `public/css/style.css`):
- **Primary Brand Accent**: `#f7c35f` (`--color-primary`)
- **Secondary Brand Accent**: `#49a760` (`--color-secondary`)
- **Deep Green Feature Band**: `#1f4e3d`
- **Heading Colour**: `#04000b` (`--color-heading`)
- **Body Text**: `#666666` (`--color-paragraph`)
- **Dark Header / Footer Surface**: Bootstrap `.bg-dark` + black `.footer-bottom`

## 3. Core Reusable Components (`views/partials/`)
- **`partials/header.ejs`**: Top utility bar (`bg-dark`), sticky `validnavs` navbar with `/assets/aistudio/Sequa_Flow_Logo_36a251a2.png`, 6 main links (`Home`, `About Us`, `Solutions` 7-item dropdown, `Industries`, `Resources`, `Contact Us`), `Call 0141 927 800` CTA, SEO `<head>` metadata, and JSON-LD script output.
- **`partials/slider.ejs`**: Full-width `.banner-area` Swiper hero featuring brand positioning, Maya School Transport, and Fleet Fuel Management.
- **`partials/breadcrumb.ejs`**: Standard `.breadcrumb-area` subpage header supporting optional `parentCrumb`.
- **`partials/footer.ejs`**: 4-column dark footer with `/assets/aistudio/Sequa_Flow_Logo_36a251a2.png`, navigation, 7 core solution links, Ruiru & Kiambu Road contact info, legal/sitemap links, and JS bundles.
