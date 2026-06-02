const RecommendedMaterials = require('../models/recommendedMaterials');
const Course = require('../models/course');
const User = require('../models/user');
const CourseProgress = require('../models/courseProgress');
const QuizAttempt = require('../models/quizAttempt');
const { generatePersonalizedMaterials, analyzeQuizPerformance } = require('../utils/aiRecommendationGenerator');

// ======================================================
// 🟢 Generate Personalized Recommendations
// ======================================================
exports.generateRecommendations = async (req, res) => {
    try {
        const { courseId } = req.body;
        const userId = req.user.id;

        if (!courseId) {
            return res.status(400).json({
                success: false,
                message: 'Course ID is required',
            });
        }

        // Check if user is enrolled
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

        const isEnrolled = course.studentsEnrolled.includes(userId);
        if (!isEnrolled) {
            return res.status(403).json({
                success: false,
                message: 'You must be enrolled in this course to get recommendations',
            });
        }

        // Check if OpenAI API key is configured
        if (!process.env.OPENAI_API_KEY) {
            return res.status(500).json({
                success: false,
                message: 'AI recommendations are not configured. Please set OPENAI_API_KEY in environment variables.',
            });
        }

        // Collect performance data
        const courseProgress = await CourseProgress.findOne({
            courseID: courseId,
            userId: userId,
        });

        const quizAttempts = await QuizAttempt.find({
            courseId: courseId,
            userId: userId,
        }).sort({ submittedAt: -1 }).exec();

        // Calculate progress metrics
        let totalLectures = 0;
        let completedLectures = 0;

        if (course.courseContent && Array.isArray(course.courseContent)) {
            course.courseContent.forEach(section => {
                if (section.subSection && Array.isArray(section.subSection)) {
                    totalLectures += section.subSection.length;
                }
            });
        }

        if (courseProgress && courseProgress.completedVideos) {
            completedLectures = courseProgress.completedVideos.length;
        }

        // Analyze quiz performance to identify weak/strong topics and wrong answers
        const { weakTopics, strongTopics, wrongAnswers } = analyzeQuizPerformance(quizAttempts, course);

        // Prepare performance data for AI
        const performanceData = {
            courseName: course.courseName,
            courseDescription: course.courseDescription,
            courseContent: course.courseContent, // Include course content with PDF and video transcripts
            quizAttempts: quizAttempts.map(attempt => ({
                percentage: attempt.percentage,
                score: attempt.score,
                totalMarks: attempt.totalMarks,
                passed: attempt.passed,
                submittedAt: attempt.submittedAt,
            })),
            courseProgress: {
                completed: completedLectures,
                total: totalLectures,
            },
            totalLectures,
            completedLectures,
            weakTopics,
            strongTopics,
            wrongAnswers, // Include wrong answers for targeted recommendations
        };

        // Generate recommendations using AI
        const aiRecommendations = await generatePersonalizedMaterials(performanceData);

        // Calculate overall metrics
        const avgQuizScore = quizAttempts.length > 0
            ? quizAttempts.reduce((sum, attempt) => sum + attempt.percentage, 0) / quizAttempts.length
            : 0;

        const progressPercentage = totalLectures > 0
            ? Math.round((completedLectures / totalLectures) * 100)
            : 0;

        // Check if recommendations already exist
        let recommendedMaterials = await RecommendedMaterials.findOne({
            userId,
            courseId,
            isActive: true,
        });

        if (recommendedMaterials) {
            // Update existing recommendations
            recommendedMaterials.materials = aiRecommendations.materials;
            recommendedMaterials.performanceAnalysis = {
                overallScore: avgQuizScore,
                weakAreas: aiRecommendations.weakAreas,
                strongAreas: aiRecommendations.strongAreas,
                progressPercentage,
                recommendations: aiRecommendations.analysis,
            };
            recommendedMaterials.generatedAt = new Date();
            recommendedMaterials.expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days
            await recommendedMaterials.save();
        } else {
            // Create new recommendations
            recommendedMaterials = await RecommendedMaterials.create({
                userId,
                courseId,
                materials: aiRecommendations.materials,
                performanceAnalysis: {
                    overallScore: avgQuizScore,
                    weakAreas: aiRecommendations.weakAreas,
                    strongAreas: aiRecommendations.strongAreas,
                    progressPercentage,
                    recommendations: aiRecommendations.analysis,
                },
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Personalized recommendations generated successfully',
            data: recommendedMaterials,
        });
    } catch (error) {
        console.error('❌ Error generating recommendations:', error);
        
        // Handle quota errors specifically
        if (error.message && error.message.includes('OPENAI_QUOTA_EXCEEDED')) {
            return res.status(503).json({
                success: false,
                message: 'OpenAI API quota exceeded. Please add credits to your OpenAI account to generate recommendations.',
                error: 'OpenAI API quota limit reached',
            });
        }
        
        res.status(500).json({
            success: false,
            message: 'Error generating recommendations',
            error: error.message,
        });
    }
};

// ======================================================
// 🟢 Get Recommendations for a Course
// ======================================================
exports.getRecommendations = async (req, res) => {
    try {
        const { courseId } = req.params;
        const userId = req.user.id;

        // Check if user is enrolled
        const course = await Course.findById(courseId);
        if (!course) {
            return res.status(404).json({
                success: false,
                message: 'Course not found',
            });
        }

        const isEnrolled = course.studentsEnrolled.includes(userId);
        if (!isEnrolled) {
            return res.status(403).json({
                success: false,
                message: 'You must be enrolled in this course to view recommendations',
            });
        }

        // Get recommendations
        const recommendations = await RecommendedMaterials.findOne({
            userId,
            courseId,
            isActive: true,
        }).populate('courseId', 'courseName');

        if (!recommendations) {
            return res.status(200).json({
                success: true,
                message: 'No recommendations found. Generate recommendations to get personalized learning materials.',
                data: null,
            });
        }

        // Check if recommendations are expired
        if (recommendations.expiresAt && recommendations.expiresAt < new Date()) {
            return res.status(200).json({
                success: true,
                message: 'Recommendations have expired. Please generate new recommendations.',
                data: null,
            });
        }

        return res.status(200).json({
            success: true,
            data: recommendations,
        });
    } catch (error) {
        console.error('❌ Error fetching recommendations:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching recommendations',
            error: error.message,
        });
    }
};

// ======================================================
// 🟢 Get All Recommendations for User
// ======================================================
exports.getAllRecommendations = async (req, res) => {
    try {
        const userId = req.user.id;

        const recommendations = await RecommendedMaterials.find({
            userId,
            isActive: true,
        })
            .populate('courseId', 'courseName courseDescription thumbnail')
            .sort({ generatedAt: -1 })
            .exec();

        // Filter out expired recommendations
        const activeRecommendations = recommendations.filter(rec => {
            if (!rec.expiresAt) return true;
            return rec.expiresAt > new Date();
        });

        return res.status(200).json({
            success: true,
            data: activeRecommendations,
        });
    } catch (error) {
        console.error('❌ Error fetching all recommendations:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching recommendations',
            error: error.message,
        });
    }
};

// ======================================================
// 🟢 Mark Material as Completed
// ======================================================
exports.markMaterialCompleted = async (req, res) => {
    try {
        const { recommendationId, materialIndex } = req.body;
        const userId = req.user.id;

        if (!recommendationId || materialIndex === undefined) {
            return res.status(400).json({
                success: false,
                message: 'Recommendation ID and material index are required',
            });
        }

        const recommendations = await RecommendedMaterials.findOne({
            _id: recommendationId,
            userId,
        });

        if (!recommendations) {
            return res.status(404).json({
                success: false,
                message: 'Recommendations not found',
            });
        }

        // Mark material as completed (you can add a completed field to materials if needed)
        // For now, we'll just return success
        // In a full implementation, you'd track which materials are completed

        return res.status(200).json({
            success: true,
            message: 'Material marked as completed',
        });
    } catch (error) {
        console.error('❌ Error marking material as completed:', error);
        res.status(500).json({
            success: false,
            message: 'Error marking material as completed',
            error: error.message,
        });
    }
};

