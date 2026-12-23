# Assignment 3 - Dead Bean Coffee Co

**Reference site:** same reference site as Assignment 2 - Death Wish Coffee ([https://www.deathwishcoffee.com](https://www.deathwishcoffee.com))

## How to run

```
npm install
npm start
```

Then open <http://localhost:3000> in the browser. (The pages must be opened through the Express server, not by double-clicking the HTML files, because `fetch` cannot load `products.json` from a `file://` address.)

## What was added

- **Express server** (`server.js`): returns each page (`/`, `/product`, `/cart`, `/checkout`) and serves the static files.
- **Product data from JSON** (`public/products.json`): loaded with `fetch` (async/await) in `script.js`; the home page grid and the product page are built from it.
- **Working Add to Cart** (`cart.js`): adds to an in-memory `cart` array and updates the cart count in the header. The array is also saved to `localStorage` so it survives page changes.
- **Cart page** (`cart.html`, `cartpage.js`): lists items, change quantity, remove item, running total. Uses `map`, `filter` and `reduce`.
- **Checkout form** (`checkout.html`, `checkout.js`): name, email, phone and address validated with regular expressions; invalid fields show an error and block the order.

## Folder structure

```
assignment-3/
  server.js
  package.json
  README.md
  public/
    index.html  product.html  cart.html  checkout.html
    styles.css
    cart.js  script.js  cartpage.js  checkout.js
    products.json
    images/
```
