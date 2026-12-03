# Sourabh Jaishwal — Developer Portfolio

A responsive, one-page React portfolio built with Vite. Its profile and work highlights use the supplied resume as the source of truth. No unverified project repositories or technology claims are included.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`; preview it with `npm run preview`.

## Project structure

- `src/App.jsx` composes the page sections.
- `src/components/` contains layout, section, project-card, and social-link components.
- `src/data/portfolio.js` is the central source for profile, skills, work highlights, experience, services, and contact links.
- `src/utils/seo.js` applies canonical metadata and Person/WebSite JSON-LD.
- `src/styles.css` contains responsive styles and reduced-motion handling.
- `public/robots.txt` and `public/sitemap.xml` are static SEO files.

## Update personal information

Edit `src/data/portfolio.js` to update resume-backed content and contact links. Add a `href` to a work highlight only when there is a verified public repository for it.

## Configure the production domain

Copy `.env.example` to `.env.local` and set `VITE_SITE_URL` to the deployed origin, for example `https://portfolio.yourdomain.com`. Before deployment, replace `https://your-domain.example` in `public/robots.txt` and `public/sitemap.xml` with the same production domain. The canonical and Open Graph URLs use `VITE_SITE_URL`.

## Deploy

For Vercel or Netlify, use the project folder as the site root, set the build command to `npm run build`, the publish directory to `dist`, and configure `VITE_SITE_URL` in the deployment environment.

The page uses no image assets or remote font requests, keeping the initial download small. Lucide icons are imported individually and tree-shaken by Vite. Content stays in the initial document rather than being deferred, which keeps the one-page portfolio straightforward and immediately readable.
