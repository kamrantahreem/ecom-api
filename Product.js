const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  title:String,
  category: String,
  price: Number,
 image: String
});

module.exports = mongoose.model("products", productSchema);