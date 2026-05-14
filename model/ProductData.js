const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    productId: String,
    productName: String,
    rating: Number
});

module.exports = mongoose.model('products', productSchema);