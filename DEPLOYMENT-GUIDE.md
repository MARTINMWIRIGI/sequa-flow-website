# Deployment Guide (`DEPLOYMENT-GUIDE.md`)

## Runtime Requirements
- **Node.js**: `v20+` (verified on `v22.23.5`)
- **Framework**: Express 5 + EJS (`server.js`)
- **Port**: `process.env.PORT || 3000` bound to `0.0.0.0`

## Environment Variables
Set production variables outside version control (never commit `.env`):
- `PORT=3000`
- `APP_URL=https://sequaflow.com`

## Build & Start Commands
```bash
npm ci
npm run build
npm run lint
npm start
```

## Production Notes
- Place behind Nginx / Cloudflare / load balancer with HTTPS termination forwarding `X-Forwarded-Proto`.
- Health check endpoint: `GET /health` returns `{ "status": "ok" }`.
- Current enquiry submissions and portal sessions are stored in memory in `server.js`; connect SMTP mail forwarding or persistent storage before production cutover.
