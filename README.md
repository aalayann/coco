# Coco Sweets website (GitHub Pages)

Plain static site: HTML, CSS and JavaScript. No build step, no database.

## Files
- `index.html`, `menu.html`, `happy-coco.html`, `order.html`: the four pages
- `404.html`: shown by GitHub Pages for unknown addresses
- `image/`: all photos, logos and icons
- `css/style.css`, `js/main.js`, `js/data.js`, `fonts/`
- `favicon.ico`, `site.webmanifest`, `robots.txt`, `sitemap.xml`
- `.nojekyll`: tells GitHub Pages to serve the files as they are

## 1. Upload to GitHub and turn on Pages
1. Sign in at github.com and click **New repository**. Name it, e.g. `coco-sweets`. Choose **Public** (free GitHub Pages needs a public repo). Click **Create repository**.
2. On the repo page click **Add file > Upload files**.
3. Unzip this package on your computer. Drag **all the files and folders inside it** (including `index.html` and the `image` folder) into the upload box. Do not upload the zip itself, and do not put them inside an extra folder: `index.html` must sit at the top level of the repo.
4. Click **Commit changes**.
5. Go to **Settings > Pages**. Under **Build and deployment**, set Source to **Deploy from a branch**, Branch `main`, folder `/ (root)`. Click **Save**.
6. Wait 1–2 minutes and refresh. Your link appears at the top, e.g. `https://YOUR-USERNAME.github.io/coco-sweets/`.

All links are relative, so the site works both at `username.github.io/coco-sweets/` and on a custom domain.

## 2. Edit prices and placeholders
Open `js/data.js`. It holds the WhatsApp number, hours, the Ice Cream Boba Shake price, the Signature Gift Box range, and the hidden rating/review data. Change a value and save. Every page reads this file when it loads.

Note: the prices already written into the HTML are what visitors without JavaScript and search engines see. If you change a price in `js/data.js`, also search for the old number in the `.html` files and change it there.

## 3. Reviews
The sample reviews and the "5.0 on Google Maps" rating are hidden for now. To bring reviews back later, the reviews section has to be added back to `index.html` (and the sample review to `happy-coco.html`).

## 4. Custom domain later
1. In **Settings > Pages > Custom domain**, type the domain and click **Save**. GitHub creates a `CNAME` file in the repo.
2. At the domain registrar, point the domain to GitHub Pages (for `www`, a CNAME record to `YOUR-USERNAME.github.io`; for the bare domain, the A records GitHub lists in its docs).
3. When the DNS check passes, tick **Enforce HTTPS**.

## 5. Once the final domain is known
These need full addresses (`https://yourdomain.com/...`), so they were left out or made relative for now:
- **Canonical**: add `<link rel="canonical" href="https://yourdomain.com/page.html">` to each page's `<head>`.
- **og:url**: add `<meta property="og:url" content="https://yourdomain.com/page.html">`.
- **og:image / twitter:image**: currently `image/og-image.jpg` (relative). Change to `https://yourdomain.com/image/og-image.jpg` so WhatsApp, Facebook and Instagram previews show the picture.
- **JSON-LD** (structured data in `index.html`, `order.html`, `404.html`): add `"url"` and `"@id"`, and make `logo`, `image` and `menu` absolute.
- **sitemap.xml**: replace `SITE_URL` with the domain, then add `Sitemap: https://yourdomain.com/sitemap.xml` to `robots.txt`.

## 404 page note
GitHub Pages shows `404.html` at whatever address was missing. Its links and images are relative, so they work when the missing address is directly inside the site folder (e.g. `/coco-sweets/old-page.html`). If someone opens a deeper missing address (e.g. `/coco-sweets/a/b.html`), the styling and images on the 404 page may not load. The text and links still show.
