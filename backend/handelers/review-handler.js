const Review = require("./../db/review")

async function userReview(model) {
    const { name, rating, message } = model;
    let review = new Review({

        name: model.name,
        rating: model.rating,
        message:model.message

    });
    await review.save();
    return review;
}

// async function getCustouserReview(userId){
//     let reviews = await Review.find({ userId: userId });
//     return reviews.map(x => x.toObject());
// }

async function getCustouserReview() {
    let reviews = await Review.find();
    return reviews.map(x => x.toObject());
}


module.exports = {userReview,getCustouserReview};