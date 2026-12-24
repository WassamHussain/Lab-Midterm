# Lab Final - Dead Bean Coffee Co

- **Name:** Wassam Hussain
- **Roll number:** FA24-BCS-131
- **N = 31**, **P = 9** (seeded products), **S = 7** (products per page), **L = 3** (low stock below this)

## How to run

1. Start MongoDB.
2. Copy `.env.example` to `.env` and set: `PORT`, `MONGO_URI`, `ADMIN_PASSWORD`, `SESSION_SECRET`.
3. `npm install`
4. `npm run seed`
5. `npm start`, then open http://localhost:3000

## Routes

| Method | Route | Purpose |
|---|---|---|
| GET | `/` | Product list with search, category, sort and pages |
| GET | `/products/:id` | One product (404 for invalid or unknown ID) |
| GET | `/admin/login` | Login form |
| POST | `/admin/login` | Check the admin password |
| POST | `/admin/logout` | Destroy the session |
| GET | `/admin/products` | Product table |
| GET | `/admin/products/new` | New product form |
| POST | `/admin/products` | Create a product |
| GET | `/admin/products/:id/edit` | Edit form |
| POST | `/admin/products/:id` | Update a product |
| POST | `/admin/products/:id/delete` | Delete a product |
| any | anything else | 404 page |

## Files changed or added

- `app.js`, `seed.js`, `package.json`, `package-lock.json`, `.env.example`, `.gitignore`, `README.md`
- `models/Product.js`
- `routes/shop.js`, `routes/admin.js`
- `middleware/productNotFound.js`, `middleware/requireAdmin.js`
- `views/index.ejs`, `views/product.ejs`, `views/404.ejs`, `views/500.ejs`
- `views/partials/header.ejs`, `footer.ejs`, `flash.ejs`, `logout.ejs`
- `views/admin/login.ejs`, `list.ejs`, `form.ejs`
- `public/styles.css`, `public/images/`
- `FA24-BCS-131-final.pdf`

## AI tools used

Claude (Anthropic)
