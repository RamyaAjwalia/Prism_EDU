// ============================================
// 📘 backend/routes/course.js
// ============================================
const express = require("express");
const router = express.Router();

// ===================================================
// Controllers Imports
// ===================================================

// 🟢 Course controllers
const {
    createCourse,
    getCourseDetails,
    getAllCourses,
    getFullCourseDetails,
    editCourse,
    deleteCourse,
    getInstructorCourses,
} = require("../controllers/course");

// 🟣 Category controller for catalog page
const {
    createCategory,
    showAllCategories,
    getCategoryPageDetails,
} = require("../controllers/category");

// 🟡 Course Progress controller
const { updateCourseProgress } = require("../controllers/courseProgress");

// 🟠 Section controllers
const { createSection, updateSection, deleteSection } = require("../controllers/section");

// 🔵 Subsection controllers
const { createSubSection, updateSubSection, deleteSubSection } = require("../controllers/subSection");

// ⭐ Rating & Review controllers
const {
    createRating,
    getAverageRating,
    getAllRatingReview,
} = require("../controllers/ratingAndReview");

// 🔐 Middleware
const { auth, isAdmin, isInstructor, isStudent } = require("../middleware/auth");

// ===================================================
// 🧩 COURSE ROUTES
// ===================================================

// 🎓 Instructor-specific routes
router.post("/createCourse", auth, isInstructor, createCourse);
router.post("/editCourse", auth, isInstructor, editCourse);
router.delete("/deleteCourse", auth, isInstructor, deleteCourse);
router.get("/getInstructorCourses", auth, isInstructor, getInstructorCourses);

// 🧱 Section management
router.post("/addSection", auth, isInstructor, createSection);
router.post("/updateSection", auth, isInstructor, updateSection);
router.post("/deleteSection", auth, isInstructor, deleteSection);

// 🧩 Subsection management
router.post("/addSubSection", auth, isInstructor, createSubSection);
router.post("/updateSubSection", auth, isInstructor, updateSubSection);
router.post("/deleteSubSection", auth, isInstructor, deleteSubSection);

// 📚 Course data
router.post("/getCourseDetails", getCourseDetails);
router.get("/getAllCourses", getAllCourses);
router.post("/getFullCourseDetails", auth, getFullCourseDetails);

// ✅ Catalog route for frontend
router.post("/getCategoryPageDetails", getCategoryPageDetails);

// 📈 Student progress tracking
router.post("/updateCourseProgress", auth, isStudent, updateCourseProgress);

// ===================================================
// 🧩 CATEGORY ROUTES (Admin Only)
// ===================================================
router.post("/createCategory", auth, isAdmin, createCategory);
router.get("/showAllCategories", showAllCategories);

// ===================================================
// 🧩 RATINGS & REVIEWS
// ===================================================
router.post("/createRating", auth, isStudent, createRating);
router.get("/getAverageRating", getAverageRating);
router.get("/getReviews", getAllRatingReview);

// ===================================================
// ✅ EXPORT ROUTER
// ===================================================
module.exports = router;
