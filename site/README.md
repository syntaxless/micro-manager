# Micro Manager website

A plain static site: HTML, CSS and one small JS file. No build step, no dependencies. Colours come from the same palettes as the app (`themes.css` is generated from `shared/themes.ts`).

To preview locally: `cd site && python3 -m http.server 8080`, then open http://localhost:8080.

## Hosting it on a subdomain (e.g. DreamHost)

1. In the DreamHost panel go to **Websites → Manage Websites → Add Website** (or **Domains**), and add the subdomain, e.g. `micro-manager.itschefff.com`. Choose "Fully hosted".
2. Upload the **contents** of this `site/` folder (not the folder itself) into that subdomain's web directory, usually `~/micro-manager.itschefff.com/`. Use SFTP (FileZilla or Cyberduck) or the panel's file manager.
3. In the panel, turn on **Let's Encrypt** (free HTTPS) for the subdomain. DNS can take up to a few hours.

The same upload works on any static host: Netlify, Cloudflare Pages, Render Static Sites, S3, etc. Point it at the `site/` folder.

## GitHub Pages (optional)

`.github/workflows/pages.yml` publishes `site/` whenever it changes on `main`. To use it, in the repo go to **Settings → Pages → Source: GitHub Actions**. For a custom domain, add it under Settings → Pages and create a `CNAME` DNS record pointing to `syntaxless.github.io`.
