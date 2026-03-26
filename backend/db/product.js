const mongoose = require("mongoose");
const { Schema } = mongoose;
// const { schema } = require("./model");
const productSchema = new mongoose.Schema({
    prodId: String,
    name: String,
    image: Array(String),
    id_size: String,
    DhotarColor: String,
    UparnColor: String,
    Price: Number,
    Discount: Number,
    discription: String,
    category: String,
    stock: Number,
    longDescription: String,
    categoryId: { type: Schema.Types.ObjectId, ref : 'categories'},
    isNewModel: Boolean,

});
const Product = mongoose.model("products", productSchema);
module.exports = Product;
