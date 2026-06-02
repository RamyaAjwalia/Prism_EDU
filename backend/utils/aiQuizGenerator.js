const { chatJsonResponse, safeJsonParse } = require("./openaiClient");

const MAX_SECTION_CHARS = 2000;
const MAX_TRANSCRIPT_CHARS = 2000;

/**
 * Generate quiz questions using AI based on course content
 * @param {Object} courseData - Course information including description, content, etc.
 * @param {Number} numQuestions - Number of questions to generate (default: 5)
 * @param {String} difficulty - Difficulty level: 'easy', 'medium', 'hard' (default: 'medium')
 * @returns {Promise<Array>} Array of quiz questions
 */
async function generateQuizQuestions(courseData, numQuestions = 5, difficulty = "medium") {
    try {
        // Extract course content information
        const courseName = courseData.courseName || "";
        const courseDescription = courseData.courseDescription || "";
        const whatYouWillLearn = courseData.whatYouWillLearn || "";

        // Extract section and subsection information
        let courseContentText = "";
        if (courseData.courseContent && Array.isArray(courseData.courseContent)) {
            courseContentText = courseData.courseContent
                .map((section) => {
                    let sectionText = `Section: ${section.sectionName || ""}\n`;
                    if (section.subSection && Array.isArray(section.subSection)) {
                        sectionText += section.subSection
                            .map((sub) => {
                                let subText = `- ${sub.title || ""}: ${sub.description || ""}`;

                                // Add PDF content if available
                                if (sub.pdfTextContent && sub.pdfTextContent.trim().length > 0) {
                                    const pdfText =
                                        sub.pdfTextContent.length > MAX_SECTION_CHARS
                                            ? sub.pdfTextContent.substring(0, MAX_SECTION_CHARS) + "..."
                                            : sub.pdfTextContent;
                                    subText += `\n  PDF Content: ${pdfText}`;
                                }

                                // Add video transcript if available
                                if (sub.videoTranscript && sub.videoTranscript.trim().length > 0) {
                                    const transcript =
                                        sub.videoTranscript.length > MAX_TRANSCRIPT_CHARS
                                            ? sub.videoTranscript.substring(0, MAX_TRANSCRIPT_CHARS) + "..."
                                            : sub.videoTranscript;
                                    subText += `\n  Video Transcript: ${transcript}`;
                                }

                                return subText;
                            })
                            .join("\n");
                    }
                    return sectionText;
                })
                .join("\n\n");
        }

        // Create prompt for AI
        const prompt = `You are an expert quiz generator for an online learning platform. Generate ${numQuestions} multiple-choice questions based on the following course information.

Course Name: ${courseName}
Course Description: ${courseDescription}
What You Will Learn: ${whatYouWillLearn}

Course Content (includes PDF content and video transcripts where available):
${courseContentText}

Requirements:
- Generate exactly ${numQuestions} questions
- Difficulty level: ${difficulty}
- Each question should have exactly 4 options (A, B, C, D)
- Only one option should be correct
- Include an explanation for the correct answer
- Questions should test understanding of key concepts from the course
- Make questions practical and relevant to the course content
- Prioritize questions based on PDF content and video transcripts when available, as these contain the actual lecture material

Format your response as a JSON array with the following structure:
[
  {
    "question": "Question text here?",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "correctAnswer": 0,
    "explanation": "Explanation of why this answer is correct"
  }
]

Where correctAnswer is the index (0-3) of the correct option. Return ONLY the JSON array, no additional text.`;

        const responseText = await chatJsonResponse({
            messages: [
                {
                    role: "system",
                    content: "You are an expert educational content creator. Generate high-quality quiz questions in JSON format only.",
                },
                {
                    role: "user",
                    content: prompt,
                },
            ],
            maxTokens: 1800,
            temperature: 0.65,
        });

        let questions;
        try {
            questions = safeJsonParse(responseText);
        } catch (parseError) {
            console.error("Error parsing AI response:", parseError);
            console.error("Response text:", responseText);
            throw new Error("Failed to parse AI-generated quiz questions");
        }

        // Validate questions structure
        if (!Array.isArray(questions) || questions.length === 0) {
            throw new Error("AI did not generate valid quiz questions");
        }

        // Validate each question
        questions = questions.map((q, index) => {
            if (!q.question || !Array.isArray(q.options) || q.options.length !== 4) {
                throw new Error(`Invalid question structure at index ${index}`);
            }
            if (typeof q.correctAnswer !== "number" || q.correctAnswer < 0 || q.correctAnswer > 3) {
                throw new Error(`Invalid correctAnswer at index ${index}`);
            }
            return {
                question: q.question,
                options: q.options,
                correctAnswer: q.correctAnswer,
                explanation: q.explanation || "No explanation provided",
            };
        });

        return questions;
    } catch (error) {
        console.error("Error generating quiz with AI:", error);
        throw error;
    }
}

module.exports = { generateQuizQuestions };
