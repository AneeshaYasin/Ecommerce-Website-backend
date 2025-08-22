import Product from "../models/productmodel.js";


export const CreateProduct = async (req, res) => {
    const { Name, description, price, review, category } = req.body;
    try {
        let userId = req.user.id
        const newProduct = new Product({
            Name,
            description,
            image: `/uploads/${req.file.filename}`,
            price,
            review,
            category,
            user: userId
        })
        await newProduct.save();
        res.status(201).json("Product created successfully", newProduct)
    } catch (error) {
        console.log(error)
        res.status(500).json("internal server error", error)
    }
}

export const GetAllProducts = async (req, res) => {
    try {
        const Findproducts = await Product.find({}).populate("user").populate("category").populate("review")
        res.status(200).json(Findproducts)
    } catch (error) {
        console.log(error)
        res.status(500).json("internal server error", error)
    }
}
export const GetProductById = async (req, res) => {
    const { productId } = req.params;
    try {
        const Findproduct = await Product.findById(productId).populate("category").populate("review").populate("user")
        res.status(200).json(Findproduct)
    } catch (error) {
        console.log(error)
        res.status(500).json("internal server error", error)
    }
}
export const DeleteProduct = async (req, res) => {
    const { productId } = req.params;
    try {
        const product = await Product.findByIdAndDelete(productId)
        if (!product) {
            return res.status(404).json("ProductId not found")
        }
        res.status(200).json("product deleted successfully")
    } catch (error) {
        console.log(error)
        res.status(500).json("internal server error", error)

    }
}
export const UpdateProduct = async (req, res) => {
    const { productId } = req.params;
    try {
        const product = await Product.findByIdAndUpdate(productId)
        if (!product) {
            return res.status(404).json("ProductId not found")
        }
        res.status(200).json("product updated successfully")
    } catch (error) {
        console.log(error)
        res.status(500).json("internal server error", error)

    }
}