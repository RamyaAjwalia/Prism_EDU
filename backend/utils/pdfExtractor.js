const fs = require('fs');
const path = require('path');
const pdf = require('pdf-parse');

/**
 * Extract text content from a PDF file
 * @param {String} filePath - Path to the PDF file
 * @returns {Promise<String>} Extracted text content
 */
async function extractTextFromPDF(filePath) {
    try {
        if (!filePath || !fs.existsSync(filePath)) {
            throw new Error('PDF file not found at path: ' + filePath);
        }

        const dataBuffer = fs.readFileSync(filePath);
        const data = await pdf(dataBuffer);
        
        // Return extracted text
        return data.text || '';
    } catch (error) {
        console.error('Error extracting text from PDF:', error);
        throw new Error('Failed to extract text from PDF: ' + error.message);
    }
}

/**
 * Extract text from PDF file object (from express-fileupload)
 * @param {Object} pdfFile - File object from req.files
 * @returns {Promise<String>} Extracted text content
 */
async function extractTextFromPDFFile(pdfFile) {
    try {
        if (!pdfFile) {
            throw new Error('PDF file is required');
        }

        const filePath = pdfFile.tempFilePath || pdfFile.path;
        if (!filePath || !fs.existsSync(filePath)) {
            throw new Error('PDF file not found. Make sure file upload middleware is configured correctly.');
        }

        return await extractTextFromPDF(filePath);
    } catch (error) {
        console.error('Error extracting text from PDF file:', error);
        throw error;
    }
}

module.exports = {
    extractTextFromPDF,
    extractTextFromPDFFile,
};

