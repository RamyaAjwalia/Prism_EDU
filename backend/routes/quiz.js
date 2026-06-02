const express = require('express');
const router = express.Router();

// ===================================================
// Controllers Imports
// ===================================================
const {
    generateQuiz,
    getQuizzesForCourse,
    getQuizDetails,
    submitQuizAttempt,
    getQuizAttempts,
    getCourseQuizAttempts,
    deleteQuiz,
} = require('../controllers/quiz');

// 🔐 Middleware
const { auth, isAdmin, isInstructor, isStudent } = require('../middleware/auth');

// ===================================================
// 🧩 QUIZ ROUTES
// ===================================================

// Generate Quiz using AI (Student, Instructor, Admin)
router.post('/generate', auth, generateQuiz);

// Get all quizzes for a course
router.get('/course/:courseId', auth, getQuizzesForCourse);

// Get quiz details (for taking quiz)
router.get('/:quizId', auth, getQuizDetails);

// Submit quiz attempt
router.post('/submit', auth, isStudent, submitQuizAttempt);

// Get user's quiz attempts for a specific quiz
router.get('/:quizId/attempts', auth, getQuizAttempts);

// Get all quiz attempts for a course (Instructor/Admin only)
router.get('/course/:courseId/attempts', auth, getCourseQuizAttempts);

// Delete quiz (Instructor/Admin only)
router.delete('/:quizId', auth, deleteQuiz);

module.exports = router;

