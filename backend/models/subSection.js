const mongoose = require('mongoose');

const subSectionSchema = new mongoose.Schema({
    title: {
        type: String
    },
    timeDuration: {
        type: String
    },
    description: {
        type: String
    },
    videoUrl: {
        type: String
    },
    pdfUrl: {
        type: String
    },
    // Extracted text content from PDF and video for AI processing
    pdfTextContent: {
        type: String
    },
    videoTranscript: {
        type: String
    }
});

module.exports = mongoose.model('SubSection', subSectionSchema) 