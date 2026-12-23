const mongoose = require('mongoose');
const config = require('./config');
const Product = require('./models/Product');
const products = require('./seedData.json');

async function seed() {
  await mongoose.connect(config.MONGO_URI);
  await Product.deleteMany();
  await Product.insertMany(products);
  console.log(`Seeded ${products.length} products into ${config.MONGO_URI}`);
  await mongoose.disconnect();
}

seed().catch(error => {
  console.error('Seeding failed:', error.message);
  process.exit(1);
});
