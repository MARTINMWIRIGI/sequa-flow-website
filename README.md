# SequaFlow Website

Laravel 12 website for SequaFlow, a Sequa Limited platform. The marketing site presents school transport, transport operations, fleet and fuel management, visitor management, smart security and business automation solutions.

## Technology

- PHP 8.2+ / Laravel 12
- Blade templates for the marketing pages
- Existing Bootstrap assets retained
- Custom responsive CSS and lightweight JavaScript for the marketing experience
- Existing React/Inertia application files retained for the application's authenticated areas

## Local setup

1. Install PHP dependencies: `composer install`
2. Copy the example environment: `cp .env.example .env`
3. Generate an application key: `php artisan key:generate`
4. Configure the database and other environment values in `.env` locally. Never commit `.env`.
5. Install frontend dependencies: `npm ci`
6. Build frontend assets: `npm run build`
7. Run database migrations if required: `php artisan migrate`
8. Start the local server: `php artisan serve`

## Main public routes

- `/` – Homepage
- `/about` – About SequaFlow
- `/products` – Solutions overview
- `/services` – Platforms overview
- `/partners` – Partnership enquiries
- `/contact` – Contact details and enquiry links
- `/solutions/maya-school-transport` – Maya School Transport Management System
- `/solutions/transport-management` – Transport Management Systems
- `/solutions/fleet-fuel-management` – Fleet and Fuel Management
- `/solutions/sequapass-visitor-management` – SequaPass Visitor Management
- `/solutions/smart-security-systems` – Smart Security Systems
- `/solutions/business-automation` – Business Automation

## SEO and content notes

- Each marketing page has a unique title and meta description.
- Public pages use canonical URLs and Open Graph metadata.
- The homepage includes Organization structured data.
- Content is written around Kenyan search intent and the actual solution scope.
- No customer deployments, partnerships, certifications, performance figures or product capabilities are asserted unless supported by supplied source information.
- Prepaid electricity and smart electricity meter content is intentionally excluded from the public marketing scope.
- Keep existing public URLs where possible. The `/products` and `/services` paths are retained but now point to the correctly named Solutions and Platforms pages.

## Deployment safety

This source package is not a production deployment. Review environment configuration, contact details, forms, image licensing, analytics and hosting settings before deploying. Keep `.env`, database files, `vendor/`, `node_modules/`, logs and build output out of Git.
