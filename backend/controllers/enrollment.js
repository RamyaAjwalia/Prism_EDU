const mailSender = require('../utils/mailSender');
const { courseEnrollmentEmail } = require('../mail/templates/courseEnrollmentEmail');
require('dotenv').config();

const User = require('../models/user');
const Course = require('../models/course');
const CourseProgress = require("../models/courseProgress");

const { default: mongoose } = require('mongoose');

// ================ Enroll Student in Course ================
exports.enrollCourse = async (req, res) => {
    try {
        // extract courseId & userId
        const { coursesId } = req.body;
        const userId = req.user.id;

        console.log('📝 Enrollment request:', { coursesId, userId });

        if (!coursesId || coursesId.length === 0) {
            return res.status(400).json({ 
                success: false, 
                message: "Please provide Course Id" 
            });
        }

        // Ensure coursesId is an array
        const courseIdsArray = Array.isArray(coursesId) ? coursesId : [coursesId];

        // Validate courses and check if already enrolled
        for (const course_id of courseIdsArray) {
            try {
                // Validate course exists
                const course = await Course.findById(course_id);
                if (!course) {
                    return res.status(404).json({ 
                        success: false, 
                        message: `Course with ID ${course_id} not found` 
                    });
                }

                // Check if user already enrolled (handle both string and ObjectId comparison)
                const uid = new mongoose.Types.ObjectId(userId);
                const isEnrolled = course.studentsEnrolled.some(enrolledId => 
                    enrolledId.toString() === userId || enrolledId.toString() === uid.toString()
                );
                if (isEnrolled) {
                    return res.status(400).json({ 
                        success: false, 
                        message: `Student is already enrolled in course: ${course.courseName}` 
                    });
                }
            } catch (error) {
                console.error('Error validating course:', error);
                return res.status(500).json({ 
                    success: false, 
                    message: error.message 
                });
            }
        }

        // Enroll student in all courses
        console.log('✅ Validation passed, proceeding with enrollment...');
        const enrollmentResult = await enrollStudents(courseIdsArray, userId);
        
        if (!enrollmentResult.success) {
            return res.status(enrollmentResult.statusCode || 500).json({
                success: false,
                message: enrollmentResult.message || "Failed to enroll in course(s)",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Successfully enrolled in course(s)",
        });
    } catch (error) {
        console.error('❌ Error while enrolling in course:', error);
        return res.status(500).json({
            success: false,
            message: 'Error while enrolling in course',
            error: error.message,
        });
    }
};

// ================ Enroll Students to course ================
const enrollStudents = async (courses, userId) => {
    if (!courses || !userId) {
        return { 
            success: false, 
            statusCode: 400,
            message: "Please Provide data for Courses or UserId" 
        };
    }

    for (const courseId of courses) {
        try {
            console.log(`📚 Enrolling in course: ${courseId}`);
            
            // Convert userId to ObjectId for consistency
            const userIdObjectId = new mongoose.Types.ObjectId(userId);
            const courseIdObjectId = new mongoose.Types.ObjectId(courseId);
            
            // Find the course and enroll the student in it
            const enrolledCourse = await Course.findOneAndUpdate(
                { _id: courseIdObjectId },
                { $push: { studentsEnrolled: userIdObjectId } },
                { new: true },
            );

            if (!enrolledCourse) {
                console.error(`❌ Course not found: ${courseId}`);
                return { 
                    success: false, 
                    statusCode: 500,
                    message: `Course with ID ${courseId} not Found` 
                };
            }

            console.log(`✅ Added to course's studentsEnrolled`);

            // Initialize course progress with 0 percent
            const courseProgress = await CourseProgress.create({
                courseID: courseIdObjectId,
                userId: userIdObjectId,
                completedVideos: [],
            });

            console.log(`✅ Created course progress: ${courseProgress._id}`);

            // Find the student and add the course to their list of enrolled courses
            const enrolledStudent = await User.findByIdAndUpdate(
                userIdObjectId,
                {
                    $push: {
                        courses: courseIdObjectId,
                        courseProgress: courseProgress._id,
                    },
                },
                { new: true }
            );

            if (!enrolledStudent) {
                console.error(`❌ User not found: ${userId}`);
                return {
                    success: false,
                    statusCode: 500,
                    message: `User with ID ${userId} not Found`
                };
            }

            console.log(`✅ Added course to user's enrolled courses`);

            // Send an email notification to the enrolled student
            try {
                await mailSender(
                    enrolledStudent.email,
                    `Successfully Enrolled into ${enrolledCourse.courseName}`,
                    courseEnrollmentEmail(enrolledCourse.courseName, `${enrolledStudent.firstName}`)
                );
            } catch (emailError) {
                console.error('Error sending enrollment email:', emailError);
                // Don't fail enrollment if email fails
            }
        } catch (error) {
            console.error('Error enrolling student:', error);
            return { 
                success: false, 
                statusCode: 500,
                message: error.message 
            };
        }
    }
    
    return { success: true };
};

// ================ Drop/Unenroll Student from Course ================
exports.dropCourse = async (req, res) => {
    try {
        // extract courseId & userId
        const { courseId } = req.body;
        const userId = req.user.id;

        console.log('📝 Drop course request:', { courseId, userId });

        if (!courseId) {
            return res.status(400).json({ 
                success: false, 
                message: "Please provide Course Id" 
            });
        }

        // Convert to ObjectId for consistency
        const userIdObjectId = new mongoose.Types.ObjectId(userId);
        const courseIdObjectId = new mongoose.Types.ObjectId(courseId);

        // Validate course exists
        const course = await Course.findById(courseIdObjectId);
        if (!course) {
            return res.status(404).json({ 
                success: false, 
                message: `Course with ID ${courseId} not found` 
            });
        }

        // Check if user is enrolled
        const isEnrolled = course.studentsEnrolled.some(enrolledId => 
            enrolledId.toString() === userId || enrolledId.toString() === userIdObjectId.toString()
        );
        
        if (!isEnrolled) {
            return res.status(400).json({ 
                success: false, 
                message: `You are not enrolled in this course: ${course.courseName}` 
            });
        }

        // Remove student from course's studentsEnrolled array
        await Course.findByIdAndUpdate(
            courseIdObjectId,
            { $pull: { studentsEnrolled: userIdObjectId } },
            { new: true }
        );
        console.log(`✅ Removed from course's studentsEnrolled`);

        // Find and delete course progress
        const courseProgress = await CourseProgress.findOneAndDelete({
            courseID: courseIdObjectId,
            userId: userIdObjectId
        });
        
        if (courseProgress) {
            console.log(`✅ Deleted course progress: ${courseProgress._id}`);
        }

        // Remove course and courseProgress from user's arrays
        const updatedUser = await User.findByIdAndUpdate(
            userIdObjectId,
            {
                $pull: {
                    courses: courseIdObjectId,
                    courseProgress: courseProgress?._id
                }
            },
            { new: true }
        );

        if (!updatedUser) {
            return res.status(404).json({
                success: false,
                message: `User not found`
            });
        }

        console.log(`✅ Removed course from user's enrolled courses`);

        return res.status(200).json({
            success: true,
            message: `Successfully dropped course: ${course.courseName}`,
        });
    } catch (error) {
        console.error('❌ Error while dropping course:', error);
        return res.status(500).json({
            success: false,
            message: 'Error while dropping course',
            error: error.message,
        });
    }
};

