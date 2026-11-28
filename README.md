# SequaFlow Website

Redesign source for Sequa Limited — **Making homes and businesses safer and smarter.**

## Product and service scope
- Maya School Transport Management System
- Transport Management System
- Fleet Fuel Management System
- SequaPass Visitor Management System
- Smart Security Systems
- Business Automation and Smart Solutions

Smart electricity / prepaid electricity meter products are intentionally outside this website scope.

## Stack
- Laravel 12 / PHP 8.2+
- Blade-rendered public pages
- Inertia / React starter stack retained where used by the application
- Custom responsive design system in `public/css/sequa-redesign.css`
- Navigation script in `public/js/sequa-site.js`

## SEO foundations included
- Dedicated search landing pages for core solution categories
- Unique page titles and descriptions
- Canonical URLs and Open Graph metadata
- Service and FAQ structured data on solution pages
- XML sitemap at `/sitemap.xml`
- Search crawler rules in `public/robots.txt`
- Internal links between related solutions and FAQs

## Important deployment notes
This redesign is on the `website-redesign` branch and is not deployed to the live cPanel website. Review and test it before merging or deploying.

The original application archive contains local dependencies, environment configuration and a SQLite database. Never commit `.env`, credentials, `vendor/`, `node_modules/`, database files, or generated caches. Use the safe `.env.example` as the deployment configuration reference and install dependencies on the target environment.

The contact form currently prepares an email using the visitor's email application. Connect and test a server-side form handler before launch if enquiries should be submitted directly from the website.

SEO rankings cannot be guaranteed. Performance, indexation, useful original content, backlinks, local signals and ongoing measurement will influence results.
