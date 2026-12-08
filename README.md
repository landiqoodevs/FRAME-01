# FRAME / 01 — Photography Studio (static demo)

Plain HTML + CSS + JS. No build step, no backend.

## Run locally
Open `index.html`, or serve the folder: `python3 -m http.server 8000` then visit http://localhost:8000

## Edit studio details
All contact info, name and tagline are in `js/config.js` (`CFG`). Replace the PLACEHOLDER values (WhatsApp digits only with country code, phone, email, Instagram, location).

## Replace images
Images are placeholders from picsum.photos. Put your files in `assets/images/...` and change the `img()` helper in `js/config.js`, or set `cover`/`gallery` per project in the `P` array in `js/main.js`.

## Edit projects, services, categories
`P`, `SERV` and `CATS` at the top of `js/main.js`.

## Deploy
- GitHub Pages: push the folder to a repo, Settings > Pages > deploy from branch (root).
- Netlify: drag and drop the folder at app.netlify.com/drop.
- Vercel: `vercel` in the folder, or import the repo (framework: Other).
Then update the canonical URL in `index.html`, `sitemap.xml` and `robots.txt`.

## Notes
Pages are hash routes (`#/work`, `#/p/<id>`, `#/contact`). The contact form opens WhatsApp with a prefilled message; the visitor must press send. Testimonials and text are demo content. Not yet included: AVIF/WebP srcset variants, structured data.
