# Photron Electrical Services (doposai.com)

Professional marketing site for **Photron Electrical Services**, built with **Next.js (App Router)**, **Tailwind CSS**, and **API routes**. Optimized for SEO, mobile-first layout, and deployment on **Render**.

## Tech stack

- Next.js 16 (App Router)
- React 19
- Tailwind CSS 4
- TypeScript
- Next.js Route Handlers (`src/app/api/contact/route.ts`)

## Project structure

```
website/
├── data/
│   └── catalog.json           # Product catalogue (edited via /admin)
├── public/
│   └── images/products/       # Legacy SVG illustrations (optional)
├── render.yaml                # Optional Render Blueprint
├── src/
│   ├── app/
│   │   ├── admin/             # Catalogue editor (password-protected API)
│   │   ├── api/contact/       # POST contact form endpoint
│   │   ├── api/catalog/       # GET public catalogue JSON
│   │   ├── api/admin/catalog/ # PUT catalogue (Bearer ADMIN_PASSWORD)
│   │   ├── about/
│   │   ├── contact/
│   │   ├── privacy-policy/
│   │   ├── products/
│   │   ├── services/
│   │   ├── terms-of-service/
│   │   ├── globals.css
│   │   ├── icon.tsx           # Favicon (generated)
│   │   ├── layout.tsx         # Shell, default metadata, JSON-LD
│   │   ├── opengraph-image.tsx
│   │   ├── page.tsx           # Home
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/            # Navbar, Footer, WhatsApp float, forms
│   └── lib/site.ts            # Business constants (domain, contacts)
└── package.json
```

## Run locally

Prerequisites: **Node.js 20+** and npm.

```bash
cd /path/to/website
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Production check:

```bash
npm run build
npm start
```

## Environment & domain

- **Canonical site URL** defaults to **`https://photron-web.onrender.com`** (see `DEFAULT_PUBLIC_ORIGIN` in `src/lib/site.ts`). On Render, **`RENDER_EXTERNAL_URL`** is picked up automatically. When you add a custom domain, set **`NEXT_PUBLIC_SITE_URL`** to `https://doposai.com` (or your final URL) in Render **Environment** so metadata, sitemap, and JSON-LD stay correct.
- To test locally with absolute URLs unchanged, no env vars are required for reading the site.
- Copy `.env.example` to `.env.local` when using **catalogue admin** (see below).

### Product catalogue & `/admin`

- Public pricing lives in `data/catalog.json` and is rendered on `/products`.
- Admin UI: **`/admin`** — loads the catalogue, lets you edit categories/items, and **Save** sends `PUT /api/admin/catalog` with `Authorization: Bearer <ADMIN_PASSWORD>`.
- Set **`ADMIN_PASSWORD`** (minimum 8 characters) in `.env.local` locally or in Render **Environment** variables. Without it, saves return HTTP 503.
- On **Render**, the filesystem is often ephemeral: edits persist until the next deploy unless you attach a **persistent disk** and set **`CATALOG_DATA_DIR`** to that mount path (for example `/data`), matching where `catalog.json` should live.

## Contact form API

`POST /api/contact` accepts JSON `{ name, phone, message }`, validates input, and returns `{ ok: true }`. Submissions are logged server-side (see `src/app/api/contact/route.ts`). For production email or CRM integration, extend this handler with your provider (e.g. SMTP, Resend, webhook).

## Deploy on Render

### Before you start

1. Push this project to **GitHub**, **GitLab**, or **Bitbucket** (Render deploys from git).
2. Sign up at [render.com](https://render.com) and connect your git provider if asked.

### Option A — Blueprint (`render.yaml`)

1. In Render: **New → Blueprint**.
2. Select your repository and branch (usually `main`).
3. Confirm `render.yaml` is detected; click **Apply**.
4. Open the created **Web Service** → **Environment** and add:
   - **`ADMIN_PASSWORD`** — long random secret (≥ 8 characters). Required so **`/admin`** catalogue saves work (HTTP 503 without it).
5. Wait for the first deploy (build runs `npm ci && npm run build`, start runs `npm start`).
6. Open the service **URL** (e.g. `https://photron-web.onrender.com`) and verify the site loads.

### Option B — Manual Web Service

1. **New → Web Service** → connect the repo.
2. **Settings:**
   - **Runtime:** Node  
   - **Build command:** `npm ci && npm run build`  
   - **Start command:** `npm start`  
   - **Health check path:** `/` (optional but recommended)
3. **Environment** (same as above), minimum:

   | Key | Example | Purpose |
   |-----|---------|---------|
   | `NODE_VERSION` | `20.18.0` | Node 20 LTS |
   | `NODE_ENV` | `production` | Production mode |
   | `NEXT_TELEMETRY_DISABLED` | `1` | Disable Next telemetry (optional) |
   | `ADMIN_PASSWORD` | *(your secret)* | Protects catalogue admin API |

Render injects **`PORT`** automatically; Next.js listens on it—no extra config.

### Custom domain (`doposai.com`)

1. Service → **Settings → Custom Domains** → **Add** → enter `doposai.com` and `www.doposai.com` if needed.
2. Add the DNS records Render shows (usually **CNAME** for subdomains or **A/ALIAS** for apex).
3. Wait for TLS and DNS propagation (often minutes; apex can take longer).

After DNS is live, add **`NEXT_PUBLIC_SITE_URL`**=`https://doposai.com` (and redeploy) so canonical URLs, Open Graph, and sitemap use your custom domain.

### Catalogue edits after deploy (persistent pricing)

Each deploy replaces the filesystem unless you use a **persistent disk**. To keep **`/admin`** price changes across deploys:

1. Service → **Disks** → **Add disk** (e.g. 1 GB), mount path **`/data`**.
2. Service → **Environment** → add **`CATALOG_DATA_DIR`** = **`/data`**.
3. Copy `data/catalog.json` into the disk once (SSH/shell or first upload), or let the app create it on first admin save if the directory is writable.

Without a disk, catalogue updates last until the next redeploy (still fine if you only edit prices via git).

### Troubleshooting

| Symptom | What to check |
|---------|----------------|
| Build fails on `npm ci` | Ensure `package-lock.json` is committed. |
| Build fails TypeScript | Run `npm run build` locally first. |
| Site works but **Save** in `/admin` → 503 | Set **`ADMIN_PASSWORD`** (≥ 8 chars) and redeploy if needed. |
| Slow cold start | Normal on lower tiers; upgrade plan or enable **always on** if available. |

### Performance notes

- Prefer **Node 20 LTS** on Render (`NODE_VERSION`).
- Images use `next/image` with remote patterns for CODI assets.

## Legal & WhatsApp

Privacy Policy and Terms of Service include sections on data practices and WhatsApp-based communication to support business verification workflows. Review and adjust with your legal adviser for your final operating context.

## License

Private project for Photron Electrical Services. All rights reserved.
