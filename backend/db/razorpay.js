const Razorpay = require("razorpay");
require('dotenv').config(); 

const razorpayInstance = new Razorpay({
  key_id: process.env.rzp_test_X9sFUlfl124NjD,
  key_secret: process.env.x2PwvGGJmn1Qw5YCziFoLypE
});

module.exports = razorpayInstance;
