const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
    question: {
        type: String,
        required: true,
    },
    options: [{
        type: String,
        required: true,
    }],
    correctAnswer: {
        type: Number, // Index of the correct option
        required: true,
    },
    explanation: {
        type: String,
    },
});

const quizSchema = new mongoose.Schema({
    courseId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Course',
        required: true,
    },
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
    },
    questions: [questionSchema],
    totalMarks: {
        type: Number,
        default: 0,
    },
    passingMarks: {
        type: Number,
        default: 0,
    },
    timeLimit: {
        type: Number, // in minutes
        default: 30,
    },
    isActive: {
        type: Boolean,
        default: true,
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    },
}, { timestamps: true });

// Calculate total marks before saving
quizSchema.pre('save', function(next) {
    if (this.questions && this.questions.length > 0) {
        this.totalMarks = this.questions.length;
    }
    next();
});

module.exports = mongoose.model('Quiz', quizSchema);

