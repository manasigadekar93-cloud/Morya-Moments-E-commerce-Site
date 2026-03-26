const mongoose = require('mongoose')
const { Schema } = mongoose;

const wishListSchema = new mongoose.Schema({
    userId: {type: Schema.Types.ObjectId, ref:'user' },// give reference from user table 
    productId: {type:mongoose.Schema.Types.ObjectId, ref:'products'}
})
module.exports = mongoose.model('wishList',wishListSchema);