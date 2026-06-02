const express = require("express");
const router = express.Router();
const {
    createCategory,
    showAllCategories,
    getCategoryPageDetails,
} = require("../controllers/Category"); // ✅ ensure capital C matches file name

// 🔐 Middleware - only import if needed
const { auth, isInstructor } = require("../middleware/auth");

// 🟢 Route for creating categories (instructor access)
router.post("/addCategory", auth, isInstructor, createCategory);
// Keep existing route for backwards compatibility
router.post("/createCategory", createCategory);
router.get("/showAllCategories", showAllCategories);
router.post("/getCategoryPageDetails", getCategoryPageDetails);

module.exports = router;
