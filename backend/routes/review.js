const express = require("express");
const router = express.Router();
const { userReview, getCustouserReview } = require ("./../handelers/review-handler")

router.post("/", async (req, res) => {
    const model = req.body;
    const review = await userReview(model);
    res.send(review);
})

// router.get("/:id", async (req, res) => {
//     let id = req.params["id"];
//     let review = await getCustouserReview(id);
//     res.send(review);
// });
  
router.get("/", async (req, res) => {
    let review = await getCustouserReview();
    res.send(review);
});


module.exports = router;
