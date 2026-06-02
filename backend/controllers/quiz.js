const Quiz = require('../models/quiz');
const QuizAttempt = require('../models/quizAttempt');
const Course = require('../models/course');
const User = require('../models/user');
const { generateQuizQuestions } = require('../utils/aiQuizGenerator');

// ======================================================
// 🟢 Generate Quiz using AI
// ======================================================
exports.generateQuiz = async (req, res) => {
    try {
        const { courseId, title, description, numQuestions, difficulty, timeLimit } = req.body;
        const userId = req.user.id;

        // Validate input
        if (!courseId || !title) {
            return res.status(400).json({
                success: false,
                message: 'Course ID and title are required',
            });
        }

        // Check if user is enrolled in the course (for students) or is instructor
        const course = await Course.findById(courseId)
            .populate({
                path: 'courseContent',
                populate: {
                    path: 'subSection',
                },
            })
            .exec();

        if (!course) {
            return res.status(404).json({
                success: false,
                message: 'Course not found',
            });
        }

        // Check if user is enrolled (student) or is the instructor
        const user = await User.findById(userId);
        const isEnrolled = course.studentsEnrolled.includes(userId);
        const isInstructor = course.instructor.toString() === userId;

        if (!isEnrolled && !isInstructor && user.accountType !== 'Admin') {
            return res.status(403).json({
                success: false,
                message: 'You must be enrolled in this course to generate quizzes',
            });
        }

        // Check if OpenAI API key is configured
        if (!process.env.OPENAI_API_KEY) {
            return res.status(500).json({
                success: false,
                message: 'AI quiz generation is not configured. Please set OPENAI_API_KEY in environment variables.',
            });
        }

        // Generate quiz questions using AI
        const questions = await generateQuizQuestions(
            course,
            numQuestions || 5,
            difficulty || 'medium'
        );

        // Create quiz
        const quiz = await Quiz.create({
            courseId,
            title,
            description: description || `AI-generated quiz for ${course.courseName}`,
            questions,
            timeLimit: timeLimit || 30,
            createdBy: userId,
        });

        return res.status(200).json({
            success: true,
            message: 'Quiz generated successfully',
            data: quiz,
        });
    } catch (error) {
        console.error('❌ Error generating quiz:', error);
        
        // Handle quota errors specifically
        if (error.message && error.message.includes('OPENAI_QUOTA_EXCEEDED')) {
            return res.status(503).json({
                success: false,
                message: 'OpenAI API quota exceeded. Please add credits to your OpenAI account to generate quizzes.',
                error: 'OpenAI API quota limit reached',
            });
        }
        
        res.status(500).json({
            success: false,
            message: 'Error generating quiz',
            error: error.message,
        });
    }
};

// ======================================================
// 🟢 Get All Quizzes for a Course
// ======================================================
exports.getQuizzesForCourse = async (req, res) => {
    try {
        const { courseId } = req.params;
        const userId = req.user.id;

        // Check if course exists
        const course = await Course.findById(courseId);
        if (!course) {
            return res.status(404).json({
                success: false,
                message: 'Course not found',
            });
        }

        // Check if user is enrolled or is instructor
        const user = await User.findById(userId);
        const isEnrolled = course.studentsEnrolled.includes(userId);
        const isInstructor = course.instructor.toString() === userId;

        if (!isEnrolled && !isInstructor && user.accountType !== 'Admin') {
            return res.status(403).json({
                success: false,
                message: 'You must be enrolled in this course to view quizzes',
            });
        }

        // Get all active quizzes for the course
        const quizzes = await Quiz.find({
            courseId,
            isActive: true,
        })
            .select('-questions.options -questions.correctAnswer') // Don't send answers
            .sort({ createdAt: -1 })
            .exec();

        // Get user's attempts for these quizzes
        const quizIds = quizzes.map(q => q._id);
        const attempts = await QuizAttempt.find({
            userId,
            quizId: { $in: quizIds },
        }).exec();

        // Map attempts to quizzes
        const quizzesWithAttempts = quizzes.map(quiz => {
            const quizAttempts = attempts.filter(a => a.quizId.toString() === quiz._id.toString());
            const bestAttempt = quizAttempts.length > 0
                ? quizAttempts.reduce((best, current) => 
                    current.percentage > best.percentage ? current : best
                  )
                : null;

            return {
                ...quiz.toObject(),
                attemptsCount: quizAttempts.length,
                bestScore: bestAttempt ? bestAttempt.percentage : null,
                lastAttempt: quizAttempts.length > 0
                    ? quizAttempts.sort((a, b) => b.submittedAt - a.submittedAt)[0]
                    : null,
            };
        });

        return res.status(200).json({
            success: true,
            data: quizzesWithAttempts,
        });
    } catch (error) {
        console.error('❌ Error fetching quizzes:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching quizzes',
            error: error.message,
        });
    }
};

// ======================================================
// 🟢 Get Quiz Details (for taking quiz)
// ======================================================
exports.getQuizDetails = async (req, res) => {
    try {
        const { quizId } = req.params;
        const userId = req.user.id;

        const quiz = await Quiz.findById(quizId)
            .populate('courseId', 'courseName')
            .exec();

        if (!quiz) {
            return res.status(404).json({
                success: false,
                message: 'Quiz not found',
            });
        }

        // Check if user is enrolled
        const course = await Course.findById(quiz.courseId);
        const isEnrolled = course.studentsEnrolled.includes(userId);
        const isInstructor = course.instructor.toString() === userId;

        if (!isEnrolled && !isInstructor) {
            return res.status(403).json({
                success: false,
                message: 'You must be enrolled in this course to take the quiz',
            });
        }

        // Don't send correct answers
        const quizData = {
            ...quiz.toObject(),
            questions: quiz.questions.map(q => ({
                question: q.question,
                options: q.options,
                // Don't include correctAnswer or explanation
            })),
        };

        return res.status(200).json({
            success: true,
            data: quizData,
        });
    } catch (error) {
        console.error('❌ Error fetching quiz details:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching quiz details',
            error: error.message,
        });
    }
};

// ======================================================
// 🟢 Submit Quiz Attempt
// ======================================================
exports.submitQuizAttempt = async (req, res) => {
    try {
        const { quizId, answers, timeTaken } = req.body;
        const userId = req.user.id;

        if (!quizId || !answers || !Array.isArray(answers)) {
            return res.status(400).json({
                success: false,
                message: 'Quiz ID and answers are required',
            });
        }

        const quiz = await Quiz.findById(quizId);
        if (!quiz) {
            return res.status(404).json({
                success: false,
                message: 'Quiz not found',
            });
        }

        // Check if user is enrolled
        const course = await Course.findById(quiz.courseId);
        const isEnrolled = course.studentsEnrolled.includes(userId);

        if (!isEnrolled) {
            return res.status(403).json({
                success: false,
                message: 'You must be enrolled in this course to submit quiz',
            });
        }

        // Grade the quiz
        const gradedAnswers = answers.map(answer => {
            const question = quiz.questions[answer.questionIndex];
            if (!question) {
                return null;
            }
            return {
                questionIndex: answer.questionIndex,
                selectedAnswer: answer.selectedAnswer,
                isCorrect: question.correctAnswer === answer.selectedAnswer,
                questionText: question.question, // Store question text for recommendations
                explanation: question.explanation || null, // Store explanation for wrong answers
            };
        }).filter(a => a !== null);

        // Calculate score
        const score = gradedAnswers.filter(a => a.isCorrect).length;
        const totalMarks = quiz.questions.length;
        const percentage = totalMarks > 0 ? Math.round((score / totalMarks) * 100 * 100) / 100 : 0;
        const passed = percentage >= (quiz.passingMarks || 50);

        // Create quiz attempt
        const quizAttempt = await QuizAttempt.create({
            quizId,
            courseId: quiz.courseId,
            userId,
            answers: gradedAnswers,
            score,
            totalMarks,
            percentage,
            passed,
            timeTaken: timeTaken || 0,
            submittedAt: new Date(),
        });

        // Get detailed results with explanations
        const detailedResults = quiz.questions.map((question, index) => {
            const answer = gradedAnswers.find(a => a.questionIndex === index);
            return {
                questionIndex: index,
                question: question.question,
                options: question.options,
                selectedAnswer: answer ? answer.selectedAnswer : null,
                correctAnswer: question.correctAnswer,
                isCorrect: answer ? answer.isCorrect : false,
                explanation: question.explanation,
            };
        });

        return res.status(200).json({
            success: true,
            message: 'Quiz submitted successfully',
            data: {
                attempt: quizAttempt,
                results: detailedResults,
            },
        });
    } catch (error) {
        console.error('❌ Error submitting quiz:', error);
        res.status(500).json({
            success: false,
            message: 'Error submitting quiz',
            error: error.message,
        });
    }
};

// ======================================================
// 🟢 Get User's Quiz Attempts
// ======================================================
exports.getQuizAttempts = async (req, res) => {
    try {
        const { quizId } = req.params;
        const userId = req.user.id;

        const attempts = await QuizAttempt.find({
            quizId,
            userId,
        })
            .sort({ submittedAt: -1 })
            .exec();

        return res.status(200).json({
            success: true,
            data: attempts,
        });
    } catch (error) {
        console.error('❌ Error fetching quiz attempts:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching quiz attempts',
            error: error.message,
        });
    }
};

// ======================================================
// 🟢 Get All Quiz Attempts for a Course (Instructor/Admin)
// ======================================================
exports.getCourseQuizAttempts = async (req, res) => {
    try {
        const { courseId } = req.params;
        const userId = req.user.id;

        // Check if user is instructor or admin
        const course = await Course.findById(courseId);
        if (!course) {
            return res.status(404).json({
                success: false,
                message: 'Course not found',
            });
        }

        const user = await User.findById(userId);
        const isInstructor = course.instructor.toString() === userId;
        const isAdmin = user.accountType === 'Admin';

        if (!isInstructor && !isAdmin) {
            return res.status(403).json({
                success: false,
                message: 'Only instructors and admins can view all quiz attempts',
            });
        }

        const attempts = await QuizAttempt.find({
            courseId,
        })
            .populate('userId', 'firstName lastName email')
            .populate('quizId', 'title')
            .sort({ submittedAt: -1 })
            .exec();

        return res.status(200).json({
            success: true,
            data: attempts,
        });
    } catch (error) {
        console.error('❌ Error fetching course quiz attempts:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching course quiz attempts',
            error: error.message,
        });
    }
};

// ======================================================
// 🟢 Delete Quiz (Instructor/Admin)
// ======================================================
exports.deleteQuiz = async (req, res) => {
    try {
        const { quizId } = req.params;
        const userId = req.user.id;

        const quiz = await Quiz.findById(quizId);
        if (!quiz) {
            return res.status(404).json({
                success: false,
                message: 'Quiz not found',
            });
        }

        // Check if user is instructor or admin
        const course = await Course.findById(quiz.courseId);
        const user = await User.findById(userId);
        const isInstructor = course.instructor.toString() === userId;
        const isAdmin = user.accountType === 'Admin';

        if (!isInstructor && !isAdmin) {
            return res.status(403).json({
                success: false,
                message: 'Only instructors and admins can delete quizzes',
            });
        }

        // Soft delete by setting isActive to false
        quiz.isActive = false;
        await quiz.save();

        return res.status(200).json({
            success: true,
            message: 'Quiz deleted successfully',
        });
    } catch (error) {
        console.error('❌ Error deleting quiz:', error);
        res.status(500).json({
            success: false,
            message: 'Error deleting quiz',
            error: error.message,
        });
    }
};

