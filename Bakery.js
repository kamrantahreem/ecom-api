const mongoose = require("mongoose");

const bakerySchema = new mongoose.Schema({
  title:String,
  category: String,
  price: Number,
 image: String
});

module.exports = mongoose.model("bakers", bakerySchema);
