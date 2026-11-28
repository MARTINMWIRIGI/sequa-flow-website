import bcrypt from 'bcryptjs';
import cookieParser from 'cookie-parser';
import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { INDUSTRIES, RESOURCES, SITE, SOLUTIONS } from './data/siteData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const SESSION_COOKIE = 'sequaflow_session';

// In-memory stores (ephemeral; connect Cloud SQL or Firestore for production persistence)
const usersByEmail = new Map();
const sessions = new Map();
const contactMessages = [];

usersByEmail.set('demo@sequaflow.com', {
    id: '1',
    name: 'SequaFlow Demo User',
    email: 'demo@sequaflow.com',
    passwordHash: bcrypt.hashSync('password', 10),
});

function escapeHtml(value) {
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function getBaseUrl(req) {
    if (process.env.APP_URL) {
        return process.env.APP_URL.replace(/\/$/, '');
    }
    const proto = req.headers['x-forwarded-proto'] || req.protocol || 'https';
    const host = req.get('host');
    return host ? `${proto}://${host}` : SITE.domain;
}

function buildOrganizationSchema(baseUrl) {
    return {
        '@context': 'https://schema.org',
        '@type': ['Organization', 'LocalBusiness'],
        name: SITE.companyName,
        alternateName: [SITE.brandName, SITE.socialHandle],
        url: baseUrl,
        logo: `${baseUrl}/assets/aistudio/Sequa_Flow_Logo_36a251a2.png`,
        image: `${baseUrl}/img/solutions/hero-operations-nairobi.jpg`,
        description:
            'SequaFlow by Sequa Limited delivers Maya School Transport Management System, Fleet Fuel Management System, SequaPass Visitor Management System, Smart Security and Business Automation across Kenya and East Africa.',
        email: SITE.email,
        telephone: SITE.phoneDisplay,
        sameAs: [SITE.googlePlaySequaPass],
        areaServed: [
            { '@type': 'Country', name: 'Kenya' },
            { '@type': 'Place', name: 'Nairobi, Ruiru, Kiambu Road & East Africa' },
        ],
        knowsAbout: [
            'School Transport Management System',
            'Fleet Fuel Management Telemetry',
            'Visitor Management System',
            'Smart Security Systems',
            'Business Process Automation',
        ],
        contactPoint: SITE.phones.map((p) => ({
            '@type': 'ContactPoint',
            telephone: p.display,
            contactType: 'customer service',
            areaServed: 'KE',
            availableLanguage: ['English', 'Swahili'],
        })),
        location: SITE.offices.map((office) => ({
            '@type': 'Place',
            name: office.name,
            address: {
                '@type': 'PostalAddress',
                streetAddress: office.address,
                addressLocality: office.name.includes('Ruiru') ? 'Ruiru' : 'Nairobi',
                addressRegion: 'Kiambu / Nairobi',
                addressCountry: 'KE',
            },
        })),
    };
}

function buildSequaPassVideoSchema(baseUrl) {
    return {
        '@context': 'https://schema.org',
        '@type': 'VideoObject',
        name: 'SequaPass Visitor Management System Walkthrough (Tenant Portal & Guard Portal)',
        description:
            'See how SequaPass (Live on Google Play: com.sequa.sequapass) connects a 3-step Tenant Portal and one-scan Guard Portal with QR and 6-digit gate passes across residential estates and offices.',
        thumbnailUrl: [`${baseUrl}/img/solutions/sequapass-visitor-management.jpg`],
        uploadDate: '2026-11-01T08:00:00+03:00',
        contentUrl: `${baseUrl}/assets/aistudio/SequaPass_Slideshow_c6cb3a52.mp4`,
        embedUrl: `${baseUrl}/solutions/visitor-management-system#sequapass-portals`,
        publisher: {
            '@type': 'Organization',
            name: SITE.companyName,
            logo: {
                '@type': 'ImageObject',
                url: `${baseUrl}/assets/aistudio/Sequa_Flow_Logo_36a251a2.png`,
            },
        },
    };
}

function buildBreadcrumbSchema(baseUrl, items) {
    return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items.map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.name,
            item: `${baseUrl}${item.path}`,
        })),
    };
}

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use((req, res, next) => {
    const sid = req.cookies?.[SESSION_COOKIE];
    const user = sid ? sessions.get(sid) || null : null;
    res.locals.user = user;
    res.locals.site = SITE;
    res.locals.solutions = SOLUTIONS;
    res.locals.industries = INDUSTRIES;
    res.locals.resources = RESOURCES;
    res.locals.currentRoute = '';
    res.locals.ogImage = `${getBaseUrl(req)}/img/solutions/hero-operations-nairobi.jpg`;
    next();
});

// Health check
app.get('/health', (_req, res) => {
    res.json({ status: 'ok' });
});

// Technical SEO: robots.txt & sitemap.xml
app.get('/robots.txt', (req, res) => {
    const baseUrl = getBaseUrl(req);
    res.type('text/plain').send(
        `User-agent: *\nAllow: /\nDisallow: /dashboard\nDisallow: /login\nDisallow: /register\n\nSitemap: ${baseUrl}/sitemap.xml\n`
    );
});

app.get('/sitemap.xml', (req, res) => {
    const baseUrl = getBaseUrl(req);
    const today = new Date().toISOString().split('T')[0];

    const staticPaths = [
        {
            path: '/',
            priority: '1.0',
            changefreq: 'weekly',
            images: [
                {
                    loc: '/img/solutions/hero-operations-nairobi.jpg',
                    title: 'SequaFlow Nairobi Operations Command & Fleet Control Centre',
                },
                {
                    loc: '/assets/aistudio/IMG-20261108-WA0008_815660b5.jpg',
                    title: 'Maya School Transport System Fleet Dashboard (8 Modules)',
                },
                {
                    loc: '/assets/aistudio/IMG-20261108-WA0013_797cf153.jpg',
                    title: 'Maya School Transport Peace of Mind for Parents and Schools',
                },
                {
                    loc: '/assets/aistudio/IMG-20261108-WA0007_24f1c54d.jpg',
                    title: 'Maya School Alerts in Real Time (Bonnet Open, Fuel Level, Unauthorised Passenger)',
                },
            ],
        },
        {
            path: '/about',
            priority: '0.8',
            changefreq: 'monthly',
            images: [
                {
                    loc: '/img/solutions/hero-operations-nairobi.jpg',
                    title: 'About Sequa Limited and SequaFlow Kenya',
                },
            ],
        },
        {
            path: '/solutions',
            priority: '0.9',
            changefreq: 'weekly',
            images: SOLUTIONS.map((sol) => ({ loc: sol.image, title: sol.imageAlt })),
        },
        { path: '/industries', priority: '0.8', changefreq: 'monthly', images: [] },
        {
            path: '/resources',
            priority: '0.8',
            changefreq: 'weekly',
            images: RESOURCES.map((article) => ({ loc: article.image, title: article.imageAlt })),
        },
        { path: '/contact', priority: '0.9', changefreq: 'monthly', images: [] },
        { path: '/privacy-policy', priority: '0.3', changefreq: 'yearly', images: [] },
        { path: '/terms-and-conditions', priority: '0.3', changefreq: 'yearly', images: [] },
    ];

    const solutionPaths = SOLUTIONS.map((sol) => {
        const imgs = [{ loc: sol.image, title: sol.imageAlt }];
        if (sol.slug === 'maya-school-transport-management-system') {
            imgs.push(
                {
                    loc: '/assets/aistudio/IMG-20261108-WA0008_815660b5.jpg',
                    title: 'Maya School Transport System Fleet Dashboard displaying 8 modules',
                },
                {
                    loc: '/assets/aistudio/IMG-20261108-WA0013_797cf153.jpg',
                    title: 'Maya School Transport Peace of Mind for Parents and Schools',
                },
                {
                    loc: '/assets/aistudio/IMG-20261108-WA0007_24f1c54d.jpg',
                    title: 'Maya School Alerts in Real Time',
                }
            );
        }
        return {
            path: sol.url,
            priority: sol.featured ? '0.95' : '0.85',
            changefreq: 'monthly',
            images: imgs,
        };
    });

    const resourcePaths = RESOURCES.map((article) => ({
        path: `/resources/${article.slug}`,
        priority: '0.7',
        changefreq: 'monthly',
        images: [{ loc: article.image, title: article.imageAlt }],
    }));

    const urls = [...staticPaths, ...solutionPaths, ...resourcePaths];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls
        .map((u) => {
            const imageXml = (u.images || [])
                .map(
                    (img) =>
                        `    <image:image>\n      <image:loc>${escapeHtml(`${baseUrl}${img.loc}`)}</image:loc>\n      <image:title>${escapeHtml(img.title)}</image:title>\n    </image:image>`
                )
                .join('\n');
            return `  <url>\n    <loc>${escapeHtml(`${baseUrl}${u.path}`)}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>${imageXml ? `\n${imageXml}` : ''}\n  </url>`;
        })
        .join('\n')}\n</urlset>`;

    res.type('application/xml').send(xml);
});

// Homepage
app.get('/', (req, res) => {
    const baseUrl = getBaseUrl(req);
    const homeFaqs = [
        {
            q: 'Who is SequaFlow designed for?',
            a: 'SequaFlow serves schools, transport operators, logistics fleets, corporate offices, residential estates, commercial properties and security-conscious institutions across Kenya and East Africa.',
        },
        {
            q: 'Can we start with one platform like Maya or Fleet Fuel Management?',
            a: 'Yes. Most organisations start with their highest operational priority—such as Maya for daily school bus coordination or Fleet Fuel Management for cost oversight—and add other SequaFlow solutions later.',
        },
        {
            q: 'How do we schedule a consultation or visit your offices?',
            a: 'Call or WhatsApp 0141 927 800 (also 0141 927 796 / 0141 927 798), email sales@sequaflow.com, or visit us at Jacaranda Plaza (2nd Floor, Ruiru) or Elroy Hub (Kiambu Road, Opposite Five Star Estate).',
        },
    ];

    res.render('home', {
        currentRoute: 'home',
        seoTitle: 'SequaFlow | Maya School Transport, Fuel & SequaPass Kenya',
        seoDescription:
            'SequaFlow by Sequa Limited provides Maya School Transport Management System, Fleet Fuel Management, SequaPass Visitor Management, Smart Security and Automation in Kenya.',
        seoKeywords:
            'SequaFlow, Sequa Limited, Maya School Transport Management System Kenya, Fleet Fuel Management System Kenya, SequaPass Visitor Management System Google Play, Smart Security Systems Nairobi, Ruiru, Kiambu Road',
        ogImageAlt: 'SequaFlow Nairobi operations dashboard for Maya School Transport, Fleet Fuel Management and SequaPass',
        canonicalUrl: `${baseUrl}/`,
        jsonLd: [
            buildOrganizationSchema(baseUrl),
            {
                '@context': 'https://schema.org',
                '@type': 'WebSite',
                name: SITE.brandName,
                alternateName: SITE.companyName,
                url: baseUrl,
                publisher: { '@type': 'Organization', name: SITE.companyName },
            },
            {
                '@context': 'https://schema.org',
                '@type': 'ItemList',
                name: 'SequaFlow Core Technology Solutions',
                itemListElement: SOLUTIONS.map((sol, idx) => ({
                    '@type': 'ListItem',
                    position: idx + 1,
                    name: sol.name,
                    url: `${baseUrl}${sol.url}`,
                })),
            },
            {
                '@context': 'https://schema.org',
                '@type': 'FAQPage',
                mainEntity: homeFaqs.map((faq) => ({
                    '@type': 'Question',
                    name: faq.q,
                    acceptedAnswer: { '@type': 'Answer', text: faq.a },
                })),
            },
            buildSequaPassVideoSchema(baseUrl),
        ],
    });
});

// About Us
app.get('/about-us', (_req, res) => res.redirect(301, '/about'));

app.get('/about', (req, res) => {
    const baseUrl = getBaseUrl(req);
    const aboutFaqs = [
        {
            q: 'What does Sequa Limited do?',
            a: 'Sequa Limited provides technology solutions focused on school transport management, fleet operations, fuel management, visitor management, smart security and business automation.',
        },
        {
            q: 'What is SequaFlow?',
            a: 'SequaFlow is the brand through which Sequa Limited presents its technology solutions for homes, businesses, schools and organisations.',
        },
        {
            q: 'Which organisations can work with SequaFlow?',
            a: 'SequaFlow serves a range of potential customers, including schools, transport operators, fleet managers, corporate organisations and businesses seeking technology-driven solutions.',
        },
        {
            q: 'Does SequaFlow provide school transport management solutions?',
            a: "Yes. Maya School Transport Management System is one of the company's featured solutions, designed for school transportation management.",
        },
        {
            q: 'How can I enquire about a solution?',
            a: "You can contact SequaFlow through the website's contact page or use the available verified contact channels to discuss your requirements.",
        },
        {
            q: 'Can I request a product demonstration?',
            a: 'Interested organisations can contact the SequaFlow team to enquire about demonstrations and discuss the suitability of a solution.',
        },
        {
            q: 'Does SequaFlow provide customised technology solutions?',
            a: "Contact the team to discuss your organisation's requirements and determine what solutions may be suitable.",
        },
    ];

    res.render('about', {
        currentRoute: 'about',
        seoTitle: 'About SequaFlow Kenya | Sequa Limited Smart Technology',
        seoDescription:
            'Discover SequaFlow, the technology solutions brand of Sequa Limited in Ruiru and Kiambu Road. Explore Maya School Transport, Fleet Fuel Management, SequaPass and Smart Security.',
        seoKeywords:
            'About SequaFlow, Sequa Limited Kenya, Jacaranda Plaza Ruiru technology company, Elroy Hub Kiambu Road, Maya School Transport developer, SequaPass estate security',
        ogImageAlt: 'SequaFlow Nairobi and Kiambu Road technology operations centre',
        canonicalUrl: `${baseUrl}/about`,
        aboutFaqs,
        jsonLd: [
            buildOrganizationSchema(baseUrl),
            buildBreadcrumbSchema(baseUrl, [
                { name: 'Home', path: '/' },
                { name: 'About Us', path: '/about' },
            ]),
            {
                '@context': 'https://schema.org',
                '@type': 'FAQPage',
                mainEntity: aboutFaqs.map((faq) => ({
                    '@type': 'Question',
                    name: faq.q,
                    acceptedAnswer: {
                        '@type': 'Answer',
                        text: faq.a,
                    },
                })),
            },
        ],
    });
});

// Solutions Overview
app.get('/solutions', (req, res) => {
    const baseUrl = getBaseUrl(req);
    res.render('solutions', {
        currentRoute: 'solutions',
        seoTitle: 'Maya, Fuel Telemetry, SequaPass & Smart Solutions | SequaFlow',
        seoDescription:
            'Explore SequaFlow platforms in Kenya: Maya School Transport, Transport Management, Fleet & Fuel Management, SequaPass Visitor Management, Smart Security and Automation.',
        seoKeywords:
            'SequaFlow solutions Kenya, Maya School Transport Management System, Maya Fleet Fuel Management, SequaPass Visitor Management, Fleet Management, Smart Security Systems, Business Automation',
        ogImageAlt: 'SequaFlow suite of seven operational technology platforms in Kenya',
        canonicalUrl: `${baseUrl}/solutions`,
        jsonLd: [
            buildBreadcrumbSchema(baseUrl, [
                { name: 'Home', path: '/' },
                { name: 'Solutions', path: '/solutions' },
            ]),
            {
                '@context': 'https://schema.org',
                '@type': 'ItemList',
                name: 'SequaFlow Technology Platforms',
                itemListElement: SOLUTIONS.map((sol, idx) => ({
                    '@type': 'ListItem',
                    position: idx + 1,
                    name: sol.name,
                    url: `${baseUrl}${sol.url}`,
                })),
            },
            buildSequaPassVideoSchema(baseUrl),
        ],
    });
});

// Legacy route redirects (301 permanent redirects)
app.get('/products', (_req, res) => res.redirect(301, '/solutions'));
app.get('/services', (_req, res) => res.redirect(301, '/solutions'));
app.get('/partners', (_req, res) => res.redirect(301, '/about#partnerships'));
app.get('/solutions/maya-school-transport', (_req, res) =>
    res.redirect(301, '/solutions/maya-school-transport-management-system')
);
app.get('/solutions/transport-management', (_req, res) =>
    res.redirect(301, '/solutions/transport-management-system')
);
app.get('/solutions/sequapass-visitor-management', (_req, res) =>
    res.redirect(301, '/solutions/visitor-management-system')
);

// Individual Solution Landing Pages
app.get('/solutions/:slug', (req, res, next) => {
    const solution = SOLUTIONS.find((s) => s.slug === req.params.slug);
    if (!solution) {
        return next();
    }

    const baseUrl = getBaseUrl(req);
    const relatedSolutions = solution.relatedSlugs
        .map((slug) => SOLUTIONS.find((s) => s.slug === slug))
        .filter(Boolean);

    const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: solution.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.q,
            acceptedAnswer: {
                '@type': 'Answer',
                text: faq.a,
            },
        })),
    };

    const softwareSchema = {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: solution.name,
        url: `${baseUrl}${solution.url}`,
        image: `${baseUrl}${solution.image}`,
        keywords: solution.seoKeywords || solution.category,
        applicationCategory: 'BusinessApplication',
        operatingSystem: solution.googlePlay ? 'Web, Android (Google Play)' : 'Web, Mobile',
        featureList: (solution.capabilities || []).map((c) => c.title).join(', '),
        provider: {
            '@type': 'Organization',
            name: SITE.companyName,
            url: baseUrl,
        },
        description: solution.seoDescription,
    };
    if (solution.googlePlay && solution.googlePlay.url) {
        softwareSchema.downloadUrl = solution.googlePlay.url;
    }

    const detailSchemas = [
        buildBreadcrumbSchema(baseUrl, [
            { name: 'Home', path: '/' },
            { name: 'Solutions', path: '/solutions' },
            { name: solution.shortName, path: solution.url },
        ]),
        softwareSchema,
        faqSchema,
    ];
    if (solution.slug === 'visitor-management-system') {
        detailSchemas.push(buildSequaPassVideoSchema(baseUrl));
    }

    res.render('solution-detail', {
        currentRoute: `solutions.${solution.slug}`,
        seoTitle: solution.seoTitle,
        seoDescription: solution.seoDescription,
        seoKeywords: solution.seoKeywords || '',
        canonicalUrl: `${baseUrl}${solution.url}`,
        ogImage: `${baseUrl}${solution.image}`,
        ogImageAlt: solution.imageAlt,
        solution,
        relatedSolutions,
        jsonLd: detailSchemas,
    });
});

// Industries Page
app.get('/industries', (req, res) => {
    const baseUrl = getBaseUrl(req);
    res.render('industries', {
        currentRoute: 'industries',
        seoTitle: 'Industries Served | Schools, Transport, Logistics & Security | SequaFlow',
        seoDescription:
            'See how schools, transport operators, logistics fleets, corporate offices and commercial facilities across Kenya use SequaFlow technology solutions.',
        seoKeywords:
            'school transport Kenya, logistics fleet fuel control East Africa, residential estate visitor management Nairobi, commercial facility smart security Kenya, SequaFlow industries',
        ogImageAlt: 'Industries served by SequaFlow across Kenya and East Africa',
        canonicalUrl: `${baseUrl}/industries`,
        jsonLd: [
            buildBreadcrumbSchema(baseUrl, [
                { name: 'Home', path: '/' },
                { name: 'Industries', path: '/industries' },
            ]),
            {
                '@context': 'https://schema.org',
                '@type': 'ItemList',
                name: 'Industries Served by SequaFlow in Kenya',
                itemListElement: INDUSTRIES.map((ind, idx) => ({
                    '@type': 'ListItem',
                    position: idx + 1,
                    name: ind.title,
                    url: `${baseUrl}/industries#${ind.id}`,
                })),
            },
        ],
    });
});

// Resources / Blog Index
app.get('/resources', (req, res) => {
    const baseUrl = getBaseUrl(req);
    res.render('resources', {
        currentRoute: 'resources',
        seoTitle: 'Resources, Technology Guides & Operational Insights | SequaFlow',
        seoDescription:
            'Read practical guides on school transport coordination, fleet fuel accountability, digital visitor management and smart security planning in Kenya.',
        seoKeywords:
            'Kenya school transport guide, fleet fuel siphoning prevention tips, SequaPass visitor register guide, commercial smart security checklist Kenya, SequaFlow resources',
        ogImageAlt: 'SequaFlow operational guides and resources hub for Kenya',
        canonicalUrl: `${baseUrl}/resources`,
        jsonLd: [
            buildBreadcrumbSchema(baseUrl, [
                { name: 'Home', path: '/' },
                { name: 'Resources', path: '/resources' },
            ]),
            {
                '@context': 'https://schema.org',
                '@type': 'Blog',
                name: 'SequaFlow Operational Guides & Resources',
                url: `${baseUrl}/resources`,
                publisher: { '@type': 'Organization', name: SITE.companyName },
                blogPost: RESOURCES.map((art) => ({
                    '@type': 'BlogPosting',
                    headline: art.title,
                    url: `${baseUrl}/resources/${art.slug}`,
                    datePublished: art.isoDate,
                    image: `${baseUrl}${art.image}`,
                })),
            },
        ],
    });
});

// Individual Resource Article
app.get('/resources/:slug', (req, res, next) => {
    const article = RESOURCES.find((item) => item.slug === req.params.slug);
    if (!article) {
        return next();
    }

    const baseUrl = getBaseUrl(req);
    const articleSchema = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': `${baseUrl}/resources/${article.slug}`,
        },
        headline: article.title,
        description: article.seoDescription,
        articleSection: article.category,
        image: `${baseUrl}${article.image}`,
        datePublished: article.isoDate,
        author: {
            '@type': 'Organization',
            name: SITE.companyName,
            url: baseUrl,
        },
        publisher: {
            '@type': 'Organization',
            name: SITE.companyName,
            logo: {
                '@type': 'ImageObject',
                url: `${baseUrl}/assets/aistudio/Sequa_Flow_Logo_36a251a2.png`,
            },
        },
    };

    res.render('resource-article', {
        currentRoute: 'resources',
        seoTitle: article.seoTitle,
        seoDescription: article.seoDescription,
        seoKeywords: `${article.category}, SequaFlow Kenya, ${article.relatedSolution.label}`,
        canonicalUrl: `${baseUrl}/resources/${article.slug}`,
        ogType: 'article',
        ogImage: `${baseUrl}${article.image}`,
        ogImageAlt: article.imageAlt,
        article,
        jsonLd: [
            buildBreadcrumbSchema(baseUrl, [
                { name: 'Home', path: '/' },
                { name: 'Resources', path: '/resources' },
                { name: article.title, path: `/resources/${article.slug}` },
            ]),
            articleSchema,
        ],
    });
});

// Contact & Consultation
app.get('/contact', (req, res) => {
    const baseUrl = getBaseUrl(req);
    const selectedSolution = req.query.solution ? String(req.query.solution) : '';
    res.render('contact', {
        currentRoute: 'contact',
        seoTitle: 'Contact SequaFlow Kenya | Call 0141 927 800 or Book Demo',
        seoDescription:
            'Contact Sequa Limited in Ruiru (Jacaranda Plaza) & Kiambu Road (Elroy Hub), call/WhatsApp 0141 927 800 or email sales@sequaflow.com for Maya, Fuel & SequaPass demos.',
        seoKeywords:
            'Contact SequaFlow Kenya, Sequa Limited 0141 927 800, sales@sequaflow.com, Jacaranda Plaza Ruiru, Elroy Hub Kiambu Road, Maya demo booking, SequaPass demo Kenya',
        ogImageAlt: 'Contact SequaFlow by Sequa Limited in Ruiru and Kiambu Road, Kenya',
        canonicalUrl: `${baseUrl}/contact`,
        selectedSolution,
        jsonLd: [
            buildOrganizationSchema(baseUrl),
            {
                '@context': 'https://schema.org',
                '@type': 'ContactPage',
                name: 'Contact SequaFlow Kenya',
                url: `${baseUrl}/contact`,
            },
            buildBreadcrumbSchema(baseUrl, [
                { name: 'Home', path: '/' },
                { name: 'Contact Us', path: '/contact' },
            ]),
        ],
    });
});

// Preserved contact form backend submission handler (supports JSON fetch and legacy POST)
function handleContactSubmit(req, res) {
    const name = String(req.body?.name || '').trim();
    const organisation = String(req.body?.organisation || '').trim();
    const email = String(req.body?.email || '').trim();
    const phone = String(req.body?.phone || '').trim();
    const solution = String(req.body?.solution || '').trim();
    const comments = String(req.body?.comments || '').trim();

    const acceptsJson = req.headers.accept?.includes('application/json') || req.is('application/json');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !emailRegex.test(email) || !comments) {
        const errorMsg = 'Please provide a valid name, email address and message.';
        if (acceptsJson) {
            return res.status(400).json({ error: errorMsg });
        }
        return res.status(400).send(`<div class="alert alert-error">${errorMsg}</div>`);
    }

    contactMessages.unshift({
        id: contactMessages.length + 1,
        name,
        organisation,
        email,
        phone,
        solution,
        comments,
        createdAt: new Date().toISOString(),
    });

    const successText = `Thank you, ${name}. Your consultation enquiry has been received by the SequaFlow team.`;
    if (acceptsJson) {
        return res.json({ ok: true, message: successText });
    }
    return res.send(`<div class="alert alert-success">${escapeHtml(successText)}</div>`);
}

app.post('/contact', handleContactSubmit);
app.post('/assets/mail/contact.php', handleContactSubmit);

// Legal Pages
app.get('/privacy-policy', (req, res) => {
    const baseUrl = getBaseUrl(req);
    res.render('privacy-policy', {
        currentRoute: 'privacy',
        seoTitle: 'Privacy Policy | Sequa Limited & SequaFlow',
        seoDescription: 'Read how Sequa Limited handles website and consultation enquiry information on sequaflow.com.',
        canonicalUrl: `${baseUrl}/privacy-policy`,
    });
});

app.get('/terms-and-conditions', (req, res) => {
    const baseUrl = getBaseUrl(req);
    res.render('terms-and-conditions', {
        currentRoute: 'terms',
        seoTitle: 'Terms and Conditions | Sequa Limited & SequaFlow',
        seoDescription: 'Terms and conditions governing use of the SequaFlow website operated by Sequa Limited.',
        canonicalUrl: `${baseUrl}/terms-and-conditions`,
    });
});

// Client Portal Auth Routes (preserved)
app.get('/login', (req, res) => {
    if (res.locals.user) {
        return res.redirect('/dashboard');
    }
    const baseUrl = getBaseUrl(req);
    res.render('auth/login', {
        currentRoute: 'login',
        seoTitle: 'Client Portal Login | SequaFlow',
        seoDescription: 'Sign in to the SequaFlow client portal.',
        canonicalUrl: `${baseUrl}/login`,
        noIndex: true,
        error: null,
        status: req.query.status ? String(req.query.status) : null,
        email: '',
    });
});

app.post('/login', async (req, res) => {
    const baseUrl = getBaseUrl(req);
    const email = String(req.body?.email || '').trim().toLowerCase();
    const password = String(req.body?.password || '');

    const user = usersByEmail.get(email);
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
        return res.status(401).render('auth/login', {
            currentRoute: 'login',
            seoTitle: 'Client Portal Login | SequaFlow',
            seoDescription: 'Sign in to the SequaFlow client portal.',
            canonicalUrl: `${baseUrl}/login`,
            noIndex: true,
            error: 'Invalid email address or password.',
            status: null,
            email,
        });
    }

    const sid = crypto.randomBytes(24).toString('hex');
    sessions.set(sid, { id: user.id, name: user.name, email: user.email });
    res.cookie(SESSION_COOKIE, sid, { httpOnly: true, sameSite: 'lax' });
    return res.redirect('/dashboard');
});

app.get('/register', (req, res) => {
    if (res.locals.user) {
        return res.redirect('/dashboard');
    }
    const baseUrl = getBaseUrl(req);
    res.render('auth/register', {
        currentRoute: 'register',
        seoTitle: 'Create Portal Account | SequaFlow',
        seoDescription: 'Register a SequaFlow portal account.',
        canonicalUrl: `${baseUrl}/register`,
        noIndex: true,
        error: null,
        name: '',
        email: '',
    });
});

app.post('/register', async (req, res) => {
    const baseUrl = getBaseUrl(req);
    const name = String(req.body?.name || '').trim();
    const email = String(req.body?.email || '').trim().toLowerCase();
    const password = String(req.body?.password || '');
    const passwordConfirmation = String(req.body?.password_confirmation || '');

    if (!name || !email || password.length < 6) {
        return res.status(400).render('auth/register', {
            currentRoute: 'register',
            seoTitle: 'Create Portal Account | SequaFlow',
            seoDescription: 'Register a SequaFlow portal account.',
            canonicalUrl: `${baseUrl}/register`,
            noIndex: true,
            error: 'Please enter your name, email, and a password of at least 6 characters.',
            name,
            email,
        });
    }

    if (password !== passwordConfirmation) {
        return res.status(400).render('auth/register', {
            currentRoute: 'register',
            seoTitle: 'Create Portal Account | SequaFlow',
            seoDescription: 'Register a SequaFlow portal account.',
            canonicalUrl: `${baseUrl}/register`,
            noIndex: true,
            error: 'Passwords do not match.',
            name,
            email,
        });
    }

    if (usersByEmail.has(email)) {
        return res.status(400).render('auth/register', {
            currentRoute: 'register',
            seoTitle: 'Create Portal Account | SequaFlow',
            seoDescription: 'Register a SequaFlow portal account.',
            canonicalUrl: `${baseUrl}/register`,
            noIndex: true,
            error: 'An account with this email already exists.',
            name,
            email,
        });
    }

    const user = {
        id: String(usersByEmail.size + 1),
        name,
        email,
        passwordHash: await bcrypt.hash(password, 10),
    };
    usersByEmail.set(email, user);

    const sid = crypto.randomBytes(24).toString('hex');
    sessions.set(sid, { id: user.id, name: user.name, email: user.email });
    res.cookie(SESSION_COOKIE, sid, { httpOnly: true, sameSite: 'lax' });
    return res.redirect('/dashboard');
});

app.post('/logout', (req, res) => {
    const sid = req.cookies?.[SESSION_COOKIE];
    if (sid) {
        sessions.delete(sid);
    }
    res.clearCookie(SESSION_COOKIE);
    return res.redirect('/');
});

app.get('/dashboard', (req, res) => {
    if (!res.locals.user) {
        return res.redirect('/login');
    }
    const baseUrl = getBaseUrl(req);
    res.render('dashboard', {
        currentRoute: 'dashboard',
        seoTitle: 'Client Portal Dashboard | SequaFlow',
        seoDescription: 'SequaFlow client portal dashboard.',
        canonicalUrl: `${baseUrl}/dashboard`,
        noIndex: true,
        contactCount: contactMessages.length,
        enquiries: contactMessages.slice(0, 15),
    });
});

// 404 fallback
app.use((req, res) => {
    const baseUrl = getBaseUrl(req);
    res.status(404).render('404', {
        currentRoute: '404',
        seoTitle: 'Page Not Found | SequaFlow',
        seoDescription: 'The requested page could not be found on SequaFlow.',
        canonicalUrl: `${baseUrl}${req.path}`,
        noIndex: true,
    });
});

app.listen(PORT, HOST, () => {
    console.log(`SequaFlow server listening on http://${HOST}:${PORT}`);
});
