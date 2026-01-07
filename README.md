# SadoWebsite

>A lightweight static website showcasing matcha products, with catalog, product details, search, and a simple checkout flow.

## Features
- Clean, responsive static pages: home, catalog, product detail, search, contact, and checkout.
- Product data stored in JSON (`matcha_products.json`) for easy updates.
- Uses `AOS` for scroll animations (see `package.json` dependency).

## Project Structure

- [index.html](index.html) — Landing / home page
- [catalog.html](catalog.html) — Product listing
- [detail_page.html](detail_page.html) — Single product detail view
- [search.html](search.html) — Search UI
- [check_out.html](check_out.html) — Checkout page
- [contact.html](contact.html) — Contact / inquiry page
- [Ivisit.html](Ivisit.html) — Additional page (visit / info)
- [matcha_products.json](matcha_products.json) — Product dataset (also mirrored under `source/`)
- css/ — Stylesheets (`style.css`, `catalog.css`, `detail_page.css`)
- js/ — JavaScript (`main.js`, `script.js`)
- product_img/ — Public product images
- source/ — Source copies of assets and `matcha_products.json`

## Getting Started

Prerequisites:

- Node.js (optional) — used for installing frontend dependency `aos` via `npm`.

To install dependencies (optional):

```
npm install
```

Run a local static server (recommended) so AJAX/JSON requests work correctly. Examples:

```
npx http-server . -p 8080
# or
npx serve .
# or use VS Code Live Server extension
```

Open `http://localhost:8080` (or the port shown) and navigate to [index.html](index.html).

## Development

- Edit HTML files at the project root.
- Update styles in the `css/` folder.
- Edit or add client logic in the `js/` folder.
- Product data: update the JSON at [matcha_products.json](matcha_products.json) — the front-end reads this file to render listings and details.
- Images: put product images in `product_img/` and reference them from the JSON or HTML.

AOS (Animate On Scroll) notes:

- The project lists `aos` in `package.json`. If you install dependencies, you can import or reference AOS assets from `node_modules` or use the CDN in HTML.

## Deployment

This is a static site — it can be hosted on GitHub Pages, Netlify, Vercel (static export), or any static file host. Ensure `matcha_products.json` and `product_img/` are included in the published assets.

## Contributing

- Make changes on a branch, test locally, and open a PR with a clear description.
- Keep product JSON schema stable: each product should include id, name, price, image path, and description.

## License

This repository does not include a license file. Add a `LICENSE` if you intend to permit reuse.

## Contact

Use [contact.html](contact.html) to link users to your contact form or email.