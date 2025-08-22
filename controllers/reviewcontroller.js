import Review from '../models/reviewmodel.js'


export const CreateReview = async (req, res) => {
    const userId = req.user.id;
    const { rating, comment, product } = req.body;
    try {
        const existingReview = await Review.findOne({ user: userId, product })
        if (existingReview) {
            res.status(400).json({ msg: "you already reviewed this product" })
        }
        const newReview = new Review({ rating, comment, user: userId, product });
        await newReview.save();
        return res.status(201).json({ success: true, message: "Review created successfully", newReview });
    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: "Internal Server Error", error });
    }
};

export const GetReviews = async (req, res) => {
    try {
        const Reviews = await Review.find({}).populate("user").populate("product");
        res.status(200).json(Reviews);
    } catch (error) {
        res.status(500).json({ msg: "Internal Server Error", error });
    }
};

export const GetReviewById = async (req, res) => {
    const { reviewId } = req.params;
    try {
        const Reviewaddress = await Review.findById({reviewId}).populate("user").populate("product");
        if (!Reviewaddress) return res.status(404).json({ msg: "Review not found" });
        res.status(200).json(Reviewaddress);
    } catch (error) {
        res.status(500).json({ msg: "Internal Server Error", error });
    }
};

export const UpdateReview = async (req, res) => {
    const { reviewId } = req.params;
    const changes = req.body;
    if (!changes) {
        res.status(404).json("Changes required")
    }
    try {
        const updatedReview = await Review.findByIdAndUpdate(reviewId, changes, { new: true });
        if (!updatedReview) {
            return res.status(404).json({ msg: "Review not found" });
        }
        res.status(200).json({ msg: "Review updated successfully", updatedReview });
    } catch (error) {
        res.status(500).json({ msg: "Internal Server Error", error });
    }
};

export const DeleteReview = async (req, res) => {
    const { reviewId } = req.params
    try {
        const Reviews = await Review.findByIdAndDelete({reviewId});
        if (!Reviews) {
            return res.status(404).json({ msg: "Review not found" });
        }
        res.status(200).json({ msg: "Review deleted successfully" });
    } catch (error) {
        res.status(500).json({ msg: "Internal Server Error", error });
    }
};
