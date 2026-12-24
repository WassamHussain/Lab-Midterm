# Server - how to run and what database it expects

## Database

MongoDB, running on your own computer at:

```
mongodb://127.0.0.1:27017/deadbean
```

The database is called `deadbean` and it is created automatically. It uses three collections: `products`, `users` and `orders`.
To use a different address set the `MONGO_URI` environment variable before starting the server.

## Run

```
npm install
npm run seed     (once - puts the 8 products into the database)
npm start        (starts the server at http://localhost:3000)
```

If the server says "Could not connect to MongoDB", MongoDB is not running. On Windows, start the "MongoDB Server" service.

## Files

- `server.js` - creates the Express app, connects to MongoDB, serves the API and the pages
- `config.js` - port, database address and the JWT secret (can be overridden with `PORT`, `MONGO_URI`, `JWT_SECRET`)
- `seed.js`, `seedData.json` - loads the products into the database
- `models/` - Mongoose models: Product, User, Order
- `routes/` - products, auth (register, login) and orders
- `middleware/` - `logger.js` (logs each request) and `auth.js` (checks the JWT)
