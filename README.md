# Commerce Nexa Website

Official Commerce Nexa marketing website built with React, TypeScript and Vite.

## Requirements
- Node.js 22.x
- npm

## Local development
```bash
npm install
npm run dev
```

## Production build
```bash
npm run typecheck
npm run build
npm run preview
```

Vite outputs the production site to `dist/`.

## Deploy to Vercel
1. Import this GitHub repository into Vercel.
2. Select the **Vite** framework preset (Vercel should detect it automatically).
3. Build command: `npm run build`.
4. Output directory: `dist`.
5. Select Node.js 22.x in Project Settings.
6. Deploy. When Git integration is enabled, pushes to `main` trigger production deployments.

The included `vercel.json` routes SPA requests to `index.html`. The website uses hash-based navigation for its internal pages.

## Contact integrations
The inquiry form hands submitted details off to WhatsApp; the visitor must press Send in WhatsApp. Consultation links open Calendly. These external services require their own accounts and availability.

## Hosting architecture
The public website frontend does not call the AppDeploy backend routes. The AppDeploy-specific backend/realtime handlers are intentionally excluded from this Vercel static-site export; they are not Vercel functions. If backend features are added later, they must be implemented as Vercel Functions or hosted separately.

## Brand asset required
The frontend expects the official logo at `public/resources/commerce-nexa-logo.png`. Add the original PNG at this exact path before deploying to production. The AppDeploy resource itself is not automatically copied when exporting source to GitHub.


## SEO
- Canonical production origin: https://commercenexa.com/
- Hash-based in-app sections retain their existing URLs; the homepage is the only independently crawlable URL in the sitemap.
- Root metadata, social cards, Organization, WebSite, Service and visible FAQ structured data are defined in index.html.
- Client-side route metadata updates titles and descriptions when visitors navigate between existing hash routes.
- robots.txt and sitemap.xml are served from the public root.
