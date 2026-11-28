# Website Structure (`WEBSITE-STRUCTURE.md`)

## Top Navigation
- `Home` (`/`)
- `About Us` (`/about`, with `301` from `/about-us`)
- `Solutions` (`/solutions`) — Dropdown:
  1. All Solutions (`/solutions`)
  2. Maya School Transport Management System (`/solutions/maya-school-transport-management-system`)
  3. Transport Management System (`/solutions/transport-management-system`)
  4. Fleet Management System (`/solutions/fleet-management-system`)
  5. Fleet Fuel Management System (`/solutions/fleet-fuel-management-system`)
  6. SequaPass Visitor Management System (`/solutions/visitor-management-system`)
  7. Smart Security Systems (`/solutions/smart-security-systems`)
  8. Business Automation and Smart Solutions (`/solutions/business-automation`)
- `Industries` (`/industries`)
- `Resources` (`/resources` & `/resources/:slug`)
- `Contact Us` (`/contact`)
- Primary Action Button: `Request a Consultation` (`/contact`)

## Supporting Routes
- Legal: `/privacy-policy`, `/terms-and-conditions`
- SEO / Ops: `/sitemap.xml`, `/robots.txt`, `/health`
- Forms: `POST /assets/mail/contact.php`, `POST /contact`
- Client Portal: `/login`, `/register`, `/logout`, `/dashboard`
- Legacy Redirects (`301`): `/products`, `/services`, `/partners`, `/about-us`, `/solutions/maya-school-transport`, `/solutions/transport-management`, `/solutions/sequapass-visitor-management`
