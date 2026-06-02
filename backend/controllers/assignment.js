const Assignment = require('../models/Assignment');
const Submission = require('../models/Submission');
const Course = require('../models/course');
const User = require('../models/user');
const { uploadImageToCloudinary } = require('../utils/imageUploader');

// Create Assignment (Instructor/Admin only)
exports.createAssignment = async (req, res) => {
    try {
        const { title, description, courseId, dueDate, maxMarks } = req.body;
        const instructorId = req.user.id;
        const assignmentFile = req.files?.assignmentFile;

        if (!title || !courseId || !dueDate || !maxMarks) {
            return res.status(400).json({ success: false, message: 'Title, course, due date, and max marks are required.' });
        }

        const course = await Course.findById(courseId);
        if (!course) {
            return res.status(404).json({ success: false, message: 'Course not found.' });
        }
        if (course.instructor.toString() !== instructorId && req.user.accountType !== 'Admin') {
            return res.status(403).json({ success: false, message: 'You are not the instructor of this course.' });
        }

        let fileUrl = null;
        if (assignmentFile) {
            const supportedTypes = ["pdf", "zip"];
            const fileType = assignmentFile.name.split('.').pop().toLowerCase();
            if (!supportedTypes.includes(fileType)) {
                return res.status(400).json({ success: false, message: 'Assignment file must be a PDF or ZIP.' });
            }
            const uploadResult = await uploadImageToCloudinary(assignmentFile, process.env.FOLDER_NAME || 'lms-assignments');
            fileUrl = uploadResult.secure_url;
        }

        const newAssignment = await Assignment.create({
            title,
            description,
            course: courseId,
            instructor: instructorId,
            dueDate,
            maxMarks,
            assignmentFile: fileUrl,
        });

        res.status(201).json({ success: true, message: 'Assignment created successfully.', data: newAssignment });
    } catch (error) {
        console.error('Error creating assignment:', error);
        res.status(500).json({ success: false, message: 'Failed to create assignment.', error: error.message });
    }
};

// Get Assignments for a Course (Instructor, Admin, and Students)
exports.getCourseAssignments = async (req, res) => {
    try {
        const { courseId } = req.params;
        const userId = req.user.id;

        const assignments = await Assignment.find({ course: courseId }).sort({ dueDate: 1 });

        // For students, also fetch their submissions
        if (req.user.accountType === 'Student') {
            const assignmentsWithSubmissions = await Promise.all(assignments.map(async (assignment) => {
                const submission = await Submission.findOne({ assignment: assignment._id, student: userId });
                return { ...assignment.toObject(), submission };
            }));
            return res.status(200).json({ success: true, data: assignmentsWithSubmissions });
        }

        res.status(200).json({ success: true, data: assignments });
    } catch (error) {
        console.error('Error fetching assignments:', error);
        res.status(500).json({ success: false, message: 'Failed to fetch assignments.', error: error.message });
    }
};

// Submit Assignment (Student only)
exports.submitAssignment = async (req, res) => {
    try {
        const { assignmentId } = req.params;
        const studentId = req.user.id;
        const submissionFile = req.files?.submissionFile;

        if (!submissionFile) {
            return res.status(400).json({ success: false, message: 'Submission file is required.' });
        }

        const assignment = await Assignment.findById(assignmentId);
        if (!assignment) {
            return res.status(404).json({ success: false, message: 'Assignment not found.' });
        }

        // Check if student is enrolled in the course
        const course = await Course.findById(assignment.course);
        if (!course || !course.studentsEnrolled.includes(studentId)) {
            return res.status(403).json({ success: false, message: 'You are not enrolled in this course.' });
        }

        // Check if already submitted
        const existingSubmission = await Submission.findOne({ assignment: assignmentId, student: studentId });
        if (existingSubmission) {
            return res.status(400).json({ success: false, message: 'You have already submitted this assignment.' });
        }

        const supportedTypes = ["pdf", "zip"];
        const fileType = submissionFile.name.split('.').pop().toLowerCase();
        if (!supportedTypes.includes(fileType)) {
            return res.status(400).json({ success: false, message: 'Submission file must be a PDF or ZIP.' });
        }

        const uploadResult = await uploadImageToCloudinary(submissionFile, process.env.FOLDER_NAME || 'lms-submissions');
        const fileUrl = uploadResult.secure_url;

        const newSubmission = await Submission.create({
            assignment: assignmentId,
            student: studentId,
            submissionFile: fileUrl,
            submittedAt: Date.now(),
        });

        res.status(201).json({ success: true, message: 'Assignment submitted successfully.', data: newSubmission });
    } catch (error) {
        console.error('Error submitting assignment:', error);
        res.status(500).json({ success: false, message: 'Failed to submit assignment.', error: error.message });
    }
};

// Get Assignment Submissions (Instructor/Admin only)
exports.getAssignmentSubmissions = async (req, res) => {
    try {
        const { assignmentId } = req.params;
        const instructorId = req.user.id;

        const assignment = await Assignment.findById(assignmentId);
        if (!assignment) {
            return res.status(404).json({ success: false, message: 'Assignment not found.' });
        }
        if (assignment.instructor.toString() !== instructorId && req.user.accountType !== 'Admin') {
            return res.status(403).json({ success: false, message: 'You are not the instructor of this assignment.' });
        }

        const submissions = await Submission.find({ assignment: assignmentId })
            .populate('student', 'firstName lastName email')
            .sort({ submittedAt: 1 });

        res.status(200).json({ success: true, data: submissions });
    } catch (error) {
        console.error('Error fetching submissions:', error);
        res.status(500).json({ success: false, message: 'Failed to fetch submissions.', error: error.message });
    }
};

// Grade Submission (Instructor/Admin only)
exports.gradeSubmission = async (req, res) => {
    try {
        const { submissionId } = req.params;
        const { marks, feedback } = req.body;
        const instructorId = req.user.id;

        if (marks === undefined || marks === null) {
            return res.status(400).json({ success: false, message: 'Marks are required.' });
        }

        const submission = await Submission.findById(submissionId).populate('assignment');
        if (!submission) {
            return res.status(404).json({ success: false, message: 'Submission not found.' });
        }
        if (submission.assignment.instructor.toString() !== instructorId && req.user.accountType !== 'Admin') {
            return res.status(403).json({ success: false, message: 'You are not authorized to grade this submission.' });
        }

        if (marks < 0 || marks > submission.assignment.maxMarks) {
            return res.status(400).json({ success: false, message: `Marks must be between 0 and ${submission.assignment.maxMarks}.` });
        }

        submission.marks = marks;
        submission.feedback = feedback;
        submission.status = 'Graded';
        submission.gradedBy = instructorId;
        submission.gradedAt = Date.now();
        await submission.save();

        res.status(200).json({ success: true, message: 'Submission graded successfully.', data: submission });
    } catch (error) {
        console.error('Error grading submission:', error);
        res.status(500).json({ success: false, message: 'Failed to grade submission.', error: error.message });
    }
};

// Delete Assignment (Instructor/Admin only)
exports.deleteAssignment = async (req, res) => {
    try {
        const { assignmentId } = req.params;
        const instructorId = req.user.id;

        const assignment = await Assignment.findById(assignmentId);
        if (!assignment) {
            return res.status(404).json({ success: false, message: 'Assignment not found.' });
        }
        if (assignment.instructor.toString() !== instructorId && req.user.accountType !== 'Admin') {
            return res.status(403).json({ success: false, message: 'You are not authorized to delete this assignment.' });
        }

        // Delete all associated submissions first
        await Submission.deleteMany({ assignment: assignmentId });
        await Assignment.findByIdAndDelete(assignmentId);

        res.status(200).json({ success: true, message: 'Assignment and its submissions deleted successfully.' });
    } catch (error) {
        console.error('Error deleting assignment:', error);
        res.status(500).json({ success: false, message: 'Failed to delete assignment.', error: error.message });
    }
};
