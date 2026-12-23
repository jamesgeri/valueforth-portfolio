# Valueforth — Financial Advisory & Technology Consulting

Static-first Next.js (App Router) + TypeScript + Tailwind CSS marketing website for **Valueforth**, built with zero custom backend and designed to deploy for $0/month on **Cloudflare Pages** (recommended) or **GitHub Pages**.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production Static Build

```bash
npm run build
```

Outputs a pure static site to `out/` (including `sitemap.xml`, `robots.txt`, and `.nojekyll`).

## Zero-Backend Configuration

Copy `.env.example` to `.env.local` (or set environment variables in Cloudflare Pages / GitHub Repository Variables):

- `NEXT_PUBLIC_CAL_URL` — Your free [Cal.com](https://cal.com) (or Calendly) booking link to enable live inline scheduling inside the consultation modal.
- `NEXT_PUBLIC_WEB3FORMS_KEY` — Your free [Web3Forms](https://web3forms.com) access key to receive Contact Form submissions straight to your inbox with built-in spam protection.
- `NEXT_PUBLIC_GA_MEASUREMENT_ID` — Google Analytics 4 measurement ID (`G-...`).
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` — Google Search Console verification token.
- `NEXT_PUBLIC_CONTACT_EMAIL` — Business email address (default `hello@valueforth.com`).

## Publishing New Insights Articles

Add a `.md` file to `content/insights/` with YAML frontmatter (`title`, `date`, `category`, `readTime`, `excerpt`, `author`). Rebuild or push to `main`—or connect free open-source [PagesCMS](https://pagescms.org) directly to your GitHub repo for a browser-based editor.

## Deploying to Cloudflare Pages (Recommended — Free for Commercial Sites)

1. Push this repo to GitHub (can be **private**).
2. In Cloudflare Dashboard → **Workers & Pages → Create → Pages → Connect to Git**.
3. Set Build command: `npm run build` and Build output directory: `out`.
4. Add your `NEXT_PUBLIC_*` environment variables and connect `valueforth.com` for automatic SSL.

## Deploying to GitHub Pages (Alternative)

A ready-to-use GitHub Actions workflow is included at `.github/workflows/deploy-gh-pages.yml`. Enable **Settings → Pages → Source: GitHub Actions** and add your `NEXT_PUBLIC_*` Repository Variables.
