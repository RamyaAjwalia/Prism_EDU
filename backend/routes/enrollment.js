const express = require('express');
const router = express.Router();

const { enrollCourse, dropCourse } = require('../controllers/enrollment');
const { auth, isStudent } = require('../middleware/auth');

// Enrollment route (replaces payment routes)
router.post('/enroll', auth, isStudent, enrollCourse);

// Drop/Unenroll route
router.post('/drop', auth, isStudent, dropCourse);

module.exports = router;

