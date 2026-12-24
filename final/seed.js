require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

// P = (31 mod 5) + 8 = 9 products
const products = [
  { name: 'Pumpkin Chai Coffee', price: 13.99, category: 'Flavoured', image: '/images/pumpkin.svg', stock: 12,
    description: 'Bold dark roast with warm pumpkin and chai spice. 10 oz bag.' },
  { name: 'White Chocolate Pistachio Coffee', price: 13.99, category: 'Flavoured', image: '/images/pistachio.svg', stock: 2,
    description: 'Smooth white chocolate and toasted pistachio over a medium-dark roast. 10 oz bag.' },
  { name: 'Maple Cinnamon Coffee', price: 13.99, category: 'Flavoured', image: '/images/maple.svg', stock: 0,
    description: 'Sweet maple and warm cinnamon in every cup. 10 oz bag.' },
  { name: 'Power Surge Coffee', price: 19.99, category: 'Specialty', image: '/images/surge.svg', stock: 25,
    description: 'Extra-caffeinated blend for the mornings that need a little more. 10 oz bag.' },
  { name: 'Dark Roast Coffee', price: 16.99, category: 'Dark Roast', image: '/images/dark.svg', stock: 40,
    description: 'Our classic dark roast: strong, smooth and never bitter. 10 oz bag.' },
  { name: 'Espresso Roast Coffee', price: 16.99, category: 'Dark Roast', image: '/images/espresso.svg', stock: 18,
    description: 'Rich, syrupy and made for the espresso machine. 10 oz bag.' },
  { name: 'Decaf Coffee', price: 15.99, category: 'Specialty', image: '/images/decaf.svg', stock: 1,
    description: 'All the flavour of our dark roast with the caffeine taken out. 10 oz bag.' },
  { name: 'Cold Brew Grounds', price: 17.99, category: 'Specialty', image: '/images/coldbrew.svg', stock: 9,
    description: 'Coarse grounds made for slow, smooth cold brew. 10 oz bag.' },
  { name: 'French Roast Coffee', price: 15.49, category: 'Dark Roast', image: '/images/dark.svg', stock: 15,
    description: 'Extra-dark and smoky with a heavy body. 10 oz bag.' }
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  await Product.deleteMany({}); // clear first, so re-running never duplicates
  await Product.insertMany(products);
  console.log(`Seeded ${products.length} products`);
  await mongoose.disconnect();
}

seed().catch(error => {
  console.error('Seeding failed:', error.message);
  process.exit(1);
});
