const mongoose = require('mongoose')

const reviewSchema = new mongoose.Schema({
    name: String,
    rating:String,
    message:String
})
module.exports = mongoose.model('review',reviewSchema);