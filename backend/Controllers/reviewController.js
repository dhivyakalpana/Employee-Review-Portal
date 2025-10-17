
const Review = require ('../models/Review');

exports.getReviews = async (req , res) => {
    try {
        const reviews = await Review.find().popular("employee");
        res.json(reviews);
    }

    catch(err){
        res.status(500).json({ message : err.message});
    }
};


exports.addReview = async (req, res) => {
    const { employee , rating, comment } = req.body;
    const review = new Review ({ employee, rating, comment});

    try{
        const newReview = await review.save();
        res.status(201).json(newReview);
    }

    catch(err){
        res.status(400).json({ message : err.message});
    }
}


