const mongoose = require('mongoose')
const { Schema } = mongoose;

const cartSchema = new mongoose.Schema({
    userId: {type: Schema.Types.ObjectId, ref:'user' },// give reference from user table 
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'products' },
    quantity:Number,
})
module.exports = mongoose.model('carts', cartSchema);