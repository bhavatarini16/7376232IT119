// models/Product.js

const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  stock: { type: Number, required: true },
  expiryDate: { type: Date },
  price: { type: Number },
  category: { type: String }
});

module.exports = mongoose.model('Product', productSchema);
