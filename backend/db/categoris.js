const mongoose = require('mongoose')

const prodSchema = new mongoose.Schema({
    name: String
})
module.exports = mongoose.model('categories',prodSchema);
