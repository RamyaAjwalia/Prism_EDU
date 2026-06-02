const express = require('express');
const router = express.Router();

// Controllers
const {
    createAssignment,
    getCourseAssignments,
    submitAssignment,
    getAssignmentSubmissions,
    gradeSubmission,
    deleteAssignment,
} = require('../controllers/assignment');

// Middleware
const { auth, isInstructor, isStudent } = require('../middleware/auth');

// Routes

// Create assignment (Instructor/Admin only)
router.post('/create', auth, createAssignment);

// Get assignments for a course (Instructor, Admin, and Students)
router.get('/course/:courseId', auth, getCourseAssignments);

// Submit assignment (Student only)
router.post('/:assignmentId/submit', auth, isStudent, submitAssignment);

// Get submissions for an assignment (Instructor/Admin only)
router.get('/:assignmentId/submissions', auth, getAssignmentSubmissions);

// Grade submission (Instructor/Admin only)
router.post('/submission/:submissionId/grade', auth, gradeSubmission);

// Delete assignment (Instructor/Admin only)
router.delete('/:assignmentId', auth, deleteAssignment);

module.exports = router;
