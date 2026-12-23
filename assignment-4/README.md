# Assignment 4 - Dead Bean Coffee Co

**Reference site:** same reference site as Assignment 2 - Death Wish Coffee ([https://www.deathwishcoffee.com](https://www.deathwishcoffee.com))

Stack: Node.js + Express, MongoDB (Mongoose), JWT login, plain JavaScript frontend.

## How to run

1. Make sure MongoDB is running on your computer (see `server/README.md`).
2. Open a terminal in the `server` folder and run:

```
npm install
npm run seed
npm start
```

3. Open <http://localhost:3000>.

`npm run seed` puts the 8 products into the database (run it once). The pages and the API are both served by the same Express server.

## What changed from Assignment 3

- `products.json` is gone. The products now live in MongoDB and the frontend loads them with `fetch('/api/products')`.
- New login and register pages. The JWT token is kept in `localStorage`.
- Checkout now sends the cart to `POST /api/orders` and only works for a logged-in user.

## REST API

| Method | Route | Login needed | Success | Errors |
|---|---|---|---|---|
| GET | `/api/products` | no | 200 list of products | |
| GET | `/api/products/:id` | no | 200 one product | 400 bad id, 404 not found |
| POST | `/api/auth/register` | no | 201 account created | 400 bad input, 409 email already used |
| POST | `/api/auth/login` | no | 200 token + user | 400 missing fields, 401 wrong email or password |
| POST | `/api/orders` | **yes** | 201 order | 400 bad input, 401 not logged in, 404 product not found |
| GET | `/api/orders` | **yes** | 200 my orders | 401 not logged in |

Passwords are hashed with bcrypt before they are saved. Custom middleware: `server/middleware/logger.js` (request logger) and `server/middleware/auth.js` (checks the JWT).

## Folder structure

```
assignment-4/
  README.md
  Assignment4_FA24-BCS-131.pdf
  server/        backend: server.js, config.js, seed.js, models/, routes/, middleware/
  public/        frontend: HTML pages, styles.css, JavaScript files, images
```
