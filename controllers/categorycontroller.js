import Category from "../models/categorymodel.js";

// Create Category
export const CreateCategory = async (req, res) => {
    try {
        const { name, product } = req.body;
        if (!name) {
            return res.status(400).json({ message: "Category name is required" });
        }
        const newCategory = new Category({ name, product});
        await newCategory.save();
        res.status(201).json({ success: true, message: "Category created successfully", category: newCategory});
    } catch (error) {
        console.error("Error creating category:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};

export const GetAllCategories = async (req, res) => {
    try {
        const categories = await Category.find({}).populate("product");
        res.status(200).json(categories);
    } catch (error) {
        console.error("Error fetching categories:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};

export const GetCategoryById = async (req, res) => {
    try {
        const { categoryId } = req.params;
        const category = await Category.findById(categoryId).populate("product");
        if (!category) {
            return res.status(404).json({ message: "Category not found" });
        }
        res.status(200).json(category);
    } catch (error) {
        console.error("Error fetching category:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};

export const UpdateCategory = async (req, res) => {
    try {
        const { categoryId } = req.params;
        const changes = req.body;
        if (!changes) {
            return res.status(404).json({ message: "Changes required" });
        }
        const updatedCategory = await Category.findByIdAndUpdate(categoryId, changes, { new: true });
        if (!updatedCategory) {
            return res.status(404).json({ message: "Category not found" });
        }
        res.status(200).json({ success: true, message: "Category updated successfully", category: updatedCategory });
    } catch (error) {
        console.error("Error updating category:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};

export const DeleteCategory = async (req, res) => {
    try {
        const { categoryId } = req.params;
        const deletedCategory = await Category.findByIdAndDelete(categoryId);

        if (!deletedCategory) {
            return res.status(404).json({ message: "Category not found" });
        }

        res.status(200).json({ success: true, message: "Category deleted successfully" });
    } catch (error) {
        console.error("Error deleting category:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};
