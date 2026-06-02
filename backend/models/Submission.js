const mongoose = require('mongoose');

const submissionSchema = new mongoose.Schema({
    assignment: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Assignment',
        required: true,
    },
    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    submissionFile: {
        type: String, // URL to the uploaded submission file (PDF/ZIP)
        required: true,
    },
    submittedAt: {
        type: Date,
        default: Date.now,
    },
    status: {
        type: String,
        enum: ['Pending', 'Graded'],
        default: 'Pending',
    },
    marks: {
        type: Number,
        min: 0,
        default: null,
    },
    feedback: {
        type: String,
        trim: true,
    },
    gradedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    },
    gradedAt: {
        type: Date,
    },
});

module.exports = mongoose.model('Submission', submissionSchema);
