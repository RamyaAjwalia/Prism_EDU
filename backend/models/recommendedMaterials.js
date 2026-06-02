const mongoose = require('mongoose');

const materialItemSchema = new mongoose.Schema({
    type: {
        type: String,
        enum: ['reading', 'video', 'practice', 'review', 'exercise', 'resource'],
        required: true,
    },
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    url: {
        type: String, // Optional URL for external resources
    },
    priority: {
        type: Number,
        default: 1, // 1 = high, 2 = medium, 3 = low
    },
    topic: {
        type: String, // Related topic/section
    },
});

const recommendedMaterialsSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    courseId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Course',
        required: true,
    },
    materials: [materialItemSchema],
    performanceAnalysis: {
        overallScore: {
            type: Number, // Average quiz score
        },
        weakAreas: [{
            type: String, // Topics/concepts student struggles with
        }],
        strongAreas: [{
            type: String, // Topics/concepts student excels at
        }],
        progressPercentage: {
            type: Number, // Course completion percentage
        },
        recommendations: {
            type: String, // AI-generated recommendation summary
        },
    },
    isActive: {
        type: Boolean,
        default: true,
    },
    generatedAt: {
        type: Date,
        default: Date.now,
    },
    expiresAt: {
        type: Date, // Recommendations expire after some time
        default: function() {
            return new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days
        },
    },
}, { timestamps: true });

// Index for efficient queries
recommendedMaterialsSchema.index({ userId: 1, courseId: 1 });
recommendedMaterialsSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

module.exports = mongoose.model('RecommendedMaterials', recommendedMaterialsSchema);

