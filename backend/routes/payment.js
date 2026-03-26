// const express = require("express");
// const crypto = require("crypto");
// const razorpayInstance = require("../db/razorpay");

// const router = express.Router();

// router.post("/create-order", async (req, res) => {
//   try {
//     const { amount, currency, receipt } = req.body;

//     const options = {
//       amount: amount * 100, // Amount in paisa
//       currency,
//       receipt
//     };

//     const order = await razorpayInstance.orders.create(options);
//     res.json(order);
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// });

// router.post("/verify-payment", async (req, res) => {
//   try {
//     const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

//     const hmac = crypto.createHmac("sha256", process.env.RAZORPAY_KEY_SECRET);
//     hmac.update(razorpay_order_id + "|" + razorpay_payment_id);
//     const generatedSignature = hmac.digest("hex");

//     if (generatedSignature === razorpay_signature) {
//       res.json({ success: true, message: "Payment verified successfully" });
//     } else {
//       res.status(400).json({ success: false, message: "Payment verification failed" });
//     }
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// });

// module.exports = router;
