const mongoose = require ("mongoose");

const reviewSchema = new mongoose.Schema ({
    employee : { type : mongoose.Schema.Types.ObjectId, ref:"Employee"},
    rating : { type: Number, required: true},
    comment : { type : String},
    date : { type : Date, default : Date.now },
});

module.exports = mongoose.model("Review", reviewSchema);