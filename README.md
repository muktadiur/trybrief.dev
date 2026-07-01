# trybrief.dev

The marketing site for [Brief](https://trybrief.dev) — a minimalist, local-first daily
work log for humans. Built with [Astro](https://astro.build) (static, no client JS).

## Develop

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output → dist/
npm run preview  # serve the built site
```

## Structure

- `src/pages/` — `index.astro` (home), `features.astro` (`/features`), `download.astro` (`/download`), and a custom `404.astro`.
- `src/components/` — `Nav`, `Hero`, `Manifesto`, `Features`, `Showcase`, `FAQ`, `Download`, `Footer`.
- `src/layouts/Base.astro` — HTML shell, SEO/Open Graph meta, fonts, and the tiny client script (theme toggle, scroll reveal, FAQ).
- `src/styles/global.css` — design tokens (light + dark), reset, shared utilities.
- `scripts/gen-og.mjs` — regenerates the social share card → `public/og.png`.
- `public/` — `brief-mark.png`, `screenshot.png`, `screenshot-light.png`, `og.png`, `robots.txt`.

## Social image

`public/og.png` (1200×630) is generated from `brief-mark.png` + the tagline:

```bash
node scripts/gen-og.mjs
```

Re-run it if the mark or tagline changes.

## Deploy (Cloudflare Pages)

1. Push this repo to GitHub.
2. Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to Git**.
3. Build command `npm run build`, output directory `dist`.
4. Add the custom domain **trybrief.dev** (DNS + SSL are automatic since it's already on Cloudflare).

## To wire up before launch

- **Download links** — in `src/components/Download.astro`, point each card's `href="#"`
  at the real `.dmg` / AppImage, and paste the real **SHA-256** for each file.
- **Light screenshot** — `public/screenshot-light.png` is currently a copy of the dark
  shot. Replace it with a real light-mode capture (sample data) and the hero swaps it in
  automatically when a visitor is in light mode.
- **Screenshots** — refresh `screenshot.png` / `screenshot-light.png` for the current
  release when the UI changes.
