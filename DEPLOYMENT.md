# Germany Career Summit 2027 — Deployment & Client Handover

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run lint
npm run build
```

This generates a static production bundle in `dist/`.

## Environment Variables (`.env`)

Copy `.env.example` to `.env` and configure:

- `VITE_REGISTRATION_URL`: Official 2027 ticketing/checkout URL (defaults to the verified 2027 WhatsApp waitlist).
- `VITE_INTEREST_WEBHOOK_URL`: Optional CRM/form endpoint receiving JSON POSTs from the "Register Your Interest" form.
- `VITE_GA_MEASUREMENT_ID`: Optional Google Analytics 4 Measurement ID (loaded only after visitor consent).
- `VITE_SHOW_PENDING_BADGES`: Set to `false` only after all pending client items are approved for production.

## Deploying to Apache / XAMPP or Static Hosting

1. Run `npm run build`.
2. Upload the contents of `dist/` to the web root (e.g., `germanycareersummit.com` document root, Vercel, Netlify, or Cloudflare Pages).
3. Ensure `robots.txt` and `sitemap.xml` are served at `/robots.txt` and `/sitemap.xml`.
