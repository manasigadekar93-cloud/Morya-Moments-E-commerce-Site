const { model } = require("mongoose");
const User = require("./../db/user");
const bcrypt = require("bcrypt");
const jwt = require('jsonwebtoken');

async function registerUser(model) {
    
    const hashPassword = await bcrypt.hash(model.password, 10);

    let user = new User({
        name: model.name,
        email: model.email,
        password: hashPassword,
        mobileNo: model.mobileNo,
        city: model.city,
        fullName: model.fullName,
        gender: model.gender,

    });
    await user.save();
}

async function loginUser(model) {
    const user = await User.findOne({ email: model.email });
    if (!user) {
        return null;
    }
    const isMatched = await bcrypt.compare(model.password, user.password);
    if (isMatched) {
        //login
        const token = jwt.sign(
            {
                id: user._id,
                name: user.name,
                email: user.email,
                mobileNo: user.mobileNo,
                city:user.city,
                isAdmin: user.isAdmin,
                fullName: user.fullName,
                gender: user.gender
            },
            "secret",
            {
                expiresIn: "1h",
            }
        );
        return {token,user}
    }
    else {
        return null;
    }
}

async function editUser(id,model) {
    await User.findByIdAndUpdate(id, model);
}

async function getUser(id) {
    let user = await User.findById(id);
    return user.toObject();
}

module.exports = { registerUser, loginUser,editUser,getUser };