const express = require('express');
const router = express.Router();

// ===================================================
// Controllers Imports
// ===================================================
const {
    generateRecommendations,
    getRecommendations,
    getAllRecommendations,
    markMaterialCompleted,
} = require('../controllers/recommendations');

// 🔐 Middleware
const { auth, isStudent } = require('../middleware/auth');

// ===================================================
// 🧩 RECOMMENDATION ROUTES
// ===================================================

// Generate personalized recommendations (Student only)
router.post('/generate', auth, isStudent, generateRecommendations);

// Get recommendations for a specific course
router.get('/course/:courseId', auth, isStudent, getRecommendations);

// Get all recommendations for the user
router.get('/all', auth, isStudent, getAllRecommendations);

// Mark material as completed
router.post('/complete', auth, isStudent, markMaterialCompleted);

module.exports = router;

