const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    items: [
      {
        productId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "products"
        },
        quantity: Number,
        price: Number
      }
    ],
    totalAmount: Number,
    customer: {
      name: String,
      phone: String,
      address: String
    },
    status: {
      type: String,
      default: "Pending" // Pending | Confirmed | Delivered
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("orders", orderSchema);
