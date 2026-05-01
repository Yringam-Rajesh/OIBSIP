const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  pizza: {
    base: String,
    sauce: String,
    cheese: String,
    veggies: [String]
  },
  amount: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    enum: ["Received", "In Kitchen", "Sent to Delivery"],
    default: "Received"
  }
}, { timestamps: true });

module.exports = mongoose.model("Order", orderSchema);