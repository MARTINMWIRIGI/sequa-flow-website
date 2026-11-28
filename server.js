import bcrypt from 'bcryptjs';
import cookieParser from 'cookie-parser';
import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const SESSION_COOKIE = 'sequaflow_session';

// In-memory stores (ephemeral; replaced by Cloud SQL or Firestore for production persistence)
const usersByEmail = new Map();
const sessions = new Map();
const contactMessages = [];

// Seed demo account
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
    res.locals.currentRoute = '';
    next();
});

// Health check
app.get('/health', (_req, res) => {
    res.json({ status: 'ok' });
});

// Public marketing routes (matching routes/web.php)
app.get('/', (_req, res) => {
    res.render('home', {
        pageTitle: 'Home',
        currentRoute: 'home',
    });
});

app.get('/about', (_req, res) => {
    res.render('about', {
        pageTitle: 'About',
        currentRoute: 'about',
    });
});

app.get('/services', (_req, res) => {
    res.render('products', {
        pageTitle: 'Services',
        currentRoute: 'services',
    });
});

app.get('/partners', (_req, res) => {
    res.render('partners', {
        pageTitle: 'Partners',
        currentRoute: 'partners',
    });
});

app.get('/products', (_req, res) => {
    res.render('services', {
        pageTitle: 'Products',
        currentRoute: 'products',
    });
});

app.get('/contact', (_req, res) => {
    res.render('contact', {
        pageTitle: 'Contact',
        currentRoute: 'contact',
    });
});

// Contact form endpoint (supports both AJAX from public/js/main.js and standard POST)
function handleContactSubmit(req, res) {
    const name = String(req.body?.name || '').trim();
    const email = String(req.body?.email || '').trim();
    const phone = String(req.body?.phone || '').trim();
    const comments = String(req.body?.comments || '').trim();

    if (!name || !email || !comments) {
        return res
            .status(400)
            .send('<div class="alert alert-error">Please provide your name, email address, and message.</div>');
    }

    contactMessages.push({
        id: contactMessages.length + 1,
        name,
        email,
        phone,
        comments,
        createdAt: new Date().toISOString(),
    });

    const safeName = escapeHtml(name);
    return res.send(
        `<div class="alert alert-success">Thank you, ${safeName}. Your message has been received by the SequaFlow team.</div>`
    );
}

app.post('/assets/mail/contact.php', handleContactSubmit);
app.post('/contact', handleContactSubmit);

// Solution detail routes
app.get('/solutions/maya-school-transport', (_req, res) => {
    res.render('solutions/maya', { currentRoute: 'solutions.maya' });
});

app.get('/solutions/transport-management', (_req, res) => {
    res.render('solutions/transport', { currentRoute: 'solutions.transport' });
});

app.get('/solutions/fleet-fuel-management', (_req, res) => {
    res.render('solutions/fleet', { currentRoute: 'solutions.fleet' });
});

app.get('/solutions/sequapass-visitor-management', (_req, res) => {
    res.render('solutions/sequapass', { currentRoute: 'solutions.sequapass' });
});

app.get('/solutions/smart-security-systems', (_req, res) => {
    res.render('solutions/security', { currentRoute: 'solutions.security' });
});

app.get('/solutions/business-automation', (_req, res) => {
    res.render('solutions/automation', { currentRoute: 'solutions.automation' });
});

// Auth routes
app.get('/login', (req, res) => {
    if (res.locals.user) {
        return res.redirect('/dashboard');
    }
    res.render('auth/login', {
        pageTitle: 'Login',
        currentRoute: 'login',
        error: null,
        status: req.query.status ? String(req.query.status) : null,
        email: '',
    });
});

app.post('/login', async (req, res) => {
    const email = String(req.body?.email || '').trim().toLowerCase();
    const password = String(req.body?.password || '');

    const user = usersByEmail.get(email);
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
        return res.status(401).render('auth/login', {
            pageTitle: 'Login',
            currentRoute: 'login',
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

app.get('/register', (_req, res) => {
    if (res.locals.user) {
        return res.redirect('/dashboard');
    }
    res.render('auth/register', {
        pageTitle: 'Register',
        currentRoute: 'register',
        error: null,
        name: '',
        email: '',
    });
});

app.post('/register', async (req, res) => {
    const name = String(req.body?.name || '').trim();
    const email = String(req.body?.email || '').trim().toLowerCase();
    const password = String(req.body?.password || '');
    const passwordConfirmation = String(req.body?.password_confirmation || '');

    if (!name || !email || password.length < 6) {
        return res.status(400).render('auth/register', {
            pageTitle: 'Register',
            currentRoute: 'register',
            error: 'Please enter your name, email, and a password of at least 6 characters.',
            name,
            email,
        });
    }

    if (password !== passwordConfirmation) {
        return res.status(400).render('auth/register', {
            pageTitle: 'Register',
            currentRoute: 'register',
            error: 'Passwords do not match.',
            name,
            email,
        });
    }

    if (usersByEmail.has(email)) {
        return res.status(400).render('auth/register', {
            pageTitle: 'Register',
            currentRoute: 'register',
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
    res.render('dashboard', {
        pageTitle: 'Dashboard',
        currentRoute: 'dashboard',
        contactCount: contactMessages.length,
    });
});

// 404 fallback
app.use((_req, res) => {
    res.status(404).render('home', {
        pageTitle: 'Home',
        currentRoute: 'home',
    });
});

app.listen(PORT, HOST, () => {
    console.log(`SequaFlow server listening on http://${HOST}:${PORT}`);
});
