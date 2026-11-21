# 🚀 MotuPlay Arcade — Production Deployment Guide

> **Target Platform**: Cloudflare Pages / Cloudflare Workers Static Assets  
> **Repository Structure**: Monorepo with Astro SSG Web App & Standalone HTML5 Game Bundles  
> **Output Directory**: `apps/arcade-web/dist/`

---

## 1. Automated Build & Output Verification

Before deploying, verify that the static production build succeeds cleanly:

```bash
cd apps/arcade-web
npm run build
```

This compiles:
- **33 Static Pages**: Homepage, 15 game player pages, 8 category discovery pages, editorial guides, admin dashboard, parents, privacy, terms, cookies, about, and contact.
- **15 Playable Games**: Embedded under `/playables/<slug>/index.html`.
- **MotuPlay SDK**: Served at `/sdk/motuplay-sdk.js`.

---

## 2. Deploying to Cloudflare Pages (Recommended)

Cloudflare Pages provides global edge distribution with automatic Brotli compression, zero recurring server cost, and instant worldwide CDN caching.

### Step-by-Step Configuration in Cloudflare Dashboard:
1. Log into your Cloudflare Dashboard and select **Workers & Pages** → **Create application** → **Pages** → **Connect to Git**.
2. Select the repository containing `motuplay-arcade`.
3. Configure the **Build Settings**:
   - **Framework Preset**: `Astro`
   - **Build command**: `cd apps/arcade-web && npm install && npm run build`
   - **Build output directory**: `apps/arcade-web/dist`
   - **Root directory**: `/`
4. Set Environment Variables:
   - `NODE_VERSION`: `20.18.0` (or higher)
5. Click **Save and Deploy**.

---

## 3. Custom Domain & SSL Configuration

1. In the Cloudflare Pages project settings, navigate to **Custom domains**.
2. Enter your production domain (e.g. `motuplay.com` or `arcade.potentiamotus.biz`).
3. Cloudflare automatically provisions a free, auto-renewing TLS 1.3 SSL/HTTPS certificate.
4. Enable HTTP/3 and Early Hints in the Cloudflare Speed settings.

---

## 4. Cache & Security Headers (`_headers`)

To ensure smooth iframe execution, audio synthesis, and security, create or verify `apps/arcade-web/public/_headers`:

```ini
/*
  X-Frame-Options: SAMEORIGIN
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: accelerometer=(), gyroscope=(), fullscreen=(self)

/sdk/*
  Cache-Control: public, max-age=86400, stale-while-revalidate=604800

/playables/*
  Cache-Control: public, max-age=86400
  X-Frame-Options: SAMEORIGIN
```

---

## 5. Continuous Deployment with GitHub Actions

A sample GitHub Actions workflow (`.github/workflows/deploy.yml`):

```yaml
name: Deploy MotuPlay Arcade to Cloudflare Pages

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'npm'
          cache-dependency-path: 'apps/arcade-web/package-lock.json'

      - name: Install & Build
        run: |
          cd apps/arcade-web
          npm install
          npm run build

      - name: Deploy to Cloudflare Pages
        uses: cloudflare/pages-action@v1
        with:
          apiToken: ${{ secrets.CLOUDFLARE_API_TOKEN }}
          accountId: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}
          projectName: 'motuplay-arcade'
          directory: 'apps/arcade-web/dist'
```
