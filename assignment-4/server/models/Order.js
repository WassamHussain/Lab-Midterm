const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [{
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    name: String,
    price: Number,
    qty: Number
  }],
  total: Number,
  customer: { name: String, email: String, phone: String, address: String }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
