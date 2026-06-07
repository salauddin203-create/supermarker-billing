const mongoose = require("mongoose");

const billSchema = new mongoose.Schema({
  userId: String,   // Clerk user ID
  customerName: String,
  items: Array,
  totalAmount: Number,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Bill", billSchema);
