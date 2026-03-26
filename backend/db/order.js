const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "users" },
  // userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  date: Date,
  // items: Array(mongoose.Schema.Types.Mixed),
  items: [mongoose.Schema.Types.Mixed],  // ✅ Fixed array syntax
  paymentType: String,
  address: mongoose.Schema.Types.Mixed,
  status: String,
});
// module.exports = mongoose.model("order", orderSchema);

const Order = mongoose.model("order", orderSchema);
module.exports = Order;


// const mongoose = require('mongoose')

// const orderSchema = new mongoose.Schema({
//     userId: {type: mongoose.Schema.Types.ObjectId, ref:'user' },
//     date:Date,
//     items: Array(mongoose.Schema.Types.Mixed),
//     paymentType: String,
//     address:mongoose.Schema.Types.Mixed,
//     status: { type: String, enum: ["Pending", "Shipped", "Delivered"], default: "Pending" }
// })
// module.exports = mongoose.model('order',orderSchema);
