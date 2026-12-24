const mongoose = require('mongoose');

const CATEGORIES = ['Dark Roast', 'Flavoured', 'Specialty'];

const productSchema = new mongoose.Schema({
  name: { type: String, required: [true, 'Name is required'], trim: true },
  price: {
    type: Number,
    cast: 'Price must be a number',
    required: [true, 'Price is required'],
    min: [0, 'Price cannot be below 0']
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: { values: CATEGORIES, message: 'Choose a valid category' }
  },
  image: String,
  description: String,
  stock: {
    type: Number,
    cast: 'Stock must be a number',
    required: [true, 'Stock is required'],
    min: [0, 'Stock cannot be below 0'],
    default: 10
  }
}, { timestamps: true });

productSchema.statics.CATEGORIES = CATEGORIES;

module.exports = mongoose.model('Product', productSchema);
