const mongoose = require('mongoose');

const answerSchema = new mongoose.Schema({
    questionIndex: {
        type: Number,
        required: true,
    },
    selectedAnswer: {
        type: Number, // Index of selected option
        required: true,
    },
    isCorrect: {
        type: Boolean,
        default: false,
    },
    questionText: {
        type: String, // Store question text for recommendations
    },
    explanation: {
        type: String, // Store explanation for wrong answers
    },
});

const quizAttemptSchema = new mongoose.Schema({
    quizId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Quiz',
        required: true,
    },
    courseId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Course',
        required: true,
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    answers: [answerSchema],
    score: {
        type: Number,
        default: 0,
    },
    totalMarks: {
        type: Number,
        default: 0,
    },
    percentage: {
        type: Number,
        default: 0,
    },
    passed: {
        type: Boolean,
        default: false,
    },
    timeTaken: {
        type: Number, // in seconds
    },
    startedAt: {
        type: Date,
        default: Date.now,
    },
    submittedAt: {
        type: Date,
    },
}, { timestamps: true });

// Calculate score and percentage before saving
quizAttemptSchema.pre('save', function(next) {
    if (this.answers && this.answers.length > 0) {
        const correctAnswers = this.answers.filter(answer => answer.isCorrect).length;
        this.score = correctAnswers;
        if (this.totalMarks > 0) {
            this.percentage = Math.round((correctAnswers / this.totalMarks) * 100 * 100) / 100;
        }
    }
    next();
});

module.exports = mongoose.model('QuizAttempt', quizAttemptSchema);

