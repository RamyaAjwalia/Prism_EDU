// ============================================
// 📘 backend/controllers/category.js
// ============================================
const Category = require("../models/Category");

// Utility function to get a random index
function getRandomInt(max) {
    return Math.floor(Math.random() * max);
}

// ============================================
// 🟢 CREATE CATEGORY
// ============================================
exports.createCategory = async (req, res) => {
    try {
        const { name, description } = req.body;

        if (!name) {
            return res.status(400).json({
                success: false,
                message: "Category name is required",
            });
        }

        const existingCategory = await Category.findOne({ name });
        if (existingCategory) {
            return res.status(400).json({
                success: false,
                message: "Category already exists",
            });
        }

        const categoryDetails = await Category.create({
            name,
            description: description || "",
        });

        return res.status(200).json({
            success: true,
            message: "Category created successfully",
            data: categoryDetails,
        });
    } catch (error) {
        console.log("❌ Error while creating Category:", error);
        return res.status(500).json({
            success: false,
            message: "Server error while creating Category",
            error: error.message,
        });
    }
};

// ============================================
// 🟡 SHOW ALL CATEGORIES
// ============================================
exports.showAllCategories = async (req, res) => {
    try {
        const allCategories = await Category.find({}, { name: true, description: true });

        return res.status(200).json({
            success: true,
            data: allCategories,
            message: "All categories fetched successfully",
        });
    } catch (error) {
        console.log("❌ Error while fetching all categories:", error);
        return res.status(500).json({
            success: false,
            message: "Error while fetching all categories",
            error: error.message,
        });
    }
};

// ============================================
// 🔵 GET CATEGORY PAGE DETAILS
// ============================================
exports.getCategoryPageDetails = async (req, res) => {
    try {
        const { categoryId } = req.body;

        if (!categoryId) {
            return res.status(400).json({
                success: false,
                message: "Missing categoryId in request body",
            });
        }

        // Fetch selected category
        const selectedCategory = await Category.findById(categoryId)
            .populate({
                path: "courses",
                match: { status: "Published" },
                populate: "ratingAndReviews",
            })
            .exec();

        if (!selectedCategory) {
            return res.status(404).json({
                success: false,
                message: "Category not found",
            });
        }

        if (selectedCategory.courses.length === 0) {
            return res.status(404).json({
                success: false,
                message: "No courses found for the selected category",
            });
        }

        // Fetch a random different category for recommendation
        const categoriesExceptSelected = await Category.find({
            _id: { $ne: categoryId },
        });

        let differentCategory = null;
        if (categoriesExceptSelected.length > 0) {
            const randomIndex = getRandomInt(categoriesExceptSelected.length);
            differentCategory = await Category.findById(categoriesExceptSelected[randomIndex]._id)
                .populate({
                    path: "courses",
                    match: { status: "Published" },
                })
                .exec();
        }

        // Fetch top-selling courses overall
        const allCategories = await Category.find()
            .populate({
                path: "courses",
                match: { status: "Published" },
                populate: { path: "instructor" },
            })
            .exec();

        const allCourses = allCategories.flatMap((category) => category.courses);
        const mostSellingCourses = allCourses
            .sort((a, b) => b.sold - a.sold)
            .slice(0, 10);

        return res.status(200).json({
            success: true,
            data: {
                selectedCategory,
                differentCategory,
                mostSellingCourses,
            },
        });
    } catch (error) {
        console.log("❌ Error while getting category page details:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error while getting category page details",
            error: error.message,
        });
    }
};
