const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String,
    isAdmin: Boolean,
    mobileNo:String,
    city: String,
    fullName: String,
    gender: String,
})
// module.exports = mongoose.model('users',userSchema);
const User = mongoose.model("users", userSchema);
module.exports = User;


