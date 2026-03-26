const express = require("express");
const { registerUser, loginUser,editUser,getUser } = require("../handelers/auth-handler");
const router = express.Router();

router.post("/register", async (req, res) => {
    let model = req.body;
    if (model.name && model.email && model.password && model.mobileNo && model.city) {
        //to do regester
        await registerUser(model);
        res.send({
            message:"user register"
        })
    }
    else {
        res.status(400).json({
            error: "Please provide name, email and passoword!"
        })
    }
});

router.post("/login", async (req, res) => {
    let model = req.body;
    if ( model.email && model.password) {
        const result = await loginUser(model);
        if (result) {
            res.send(result);
        } else {
            res.status(400).json({
                error: "Email or Password is incorrect"
            });
        }
    }
    else {
        res.status(400).json({
            error: "Please provide email and passoword!"
        });
    }
});

router.put("/:id", async (req, res) => {
    let model = req.body;
    let id = req.params["id"];
    await editUser(id, model);
    res.send({message:"Profile Edited"});
})

router.get("/:id", async (req, res) => {
    let id = req.params["id"];
    let user =  await getUser(id);
    res.send(user);
})

module.exports = router;