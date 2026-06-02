const { chatJsonResponse, safeJsonParse } = require("./openaiClient");

const MAX_SECTION_CHARS = 1500;
const MAX_TRANSCRIPT_CHARS = 1500;

/**
 * Generate personalized learning materials based on student performance
 * @param {Object} performanceData - Student performance data
 * @returns {Promise<Object>} Recommended materials and analysis
 */
async function generatePersonalizedMaterials(performanceData) {
    try {
        const {
            courseName,
            courseDescription,
            courseContent,
            quizAttempts,
            courseProgress,
            totalLectures,
            completedLectures,
            weakTopics,
            strongTopics,
            wrongAnswers = [],
        } = performanceData;

        const avgQuizScore =
            quizAttempts && quizAttempts.length > 0
                ? quizAttempts.reduce((sum, attempt) => sum + attempt.percentage, 0) / quizAttempts.length
                : 0;

        const progressPercentage = totalLectures > 0 ? Math.round((completedLectures / totalLectures) * 100) : 0;

        // Extract course content with PDF and video transcripts
        let courseContentText = "";
        if (courseContent && Array.isArray(courseContent)) {
            courseContentText = courseContent
                .map((section) => {
                    let sectionText = `Section: ${section.sectionName || ""}\n`;
                    if (section.subSection && Array.isArray(section.subSection)) {
                        sectionText += section.subSection
                            .map((sub) => {
                                let subText = `- ${sub.title || ""}: ${sub.description || ""}`;

                                if (sub.pdfTextContent && sub.pdfTextContent.trim().length > 0) {
                                    const pdfText =
                                        sub.pdfTextContent.length > MAX_SECTION_CHARS
                                            ? sub.pdfTextContent.substring(0, MAX_SECTION_CHARS) + "..."
                                            : sub.pdfTextContent;
                                    subText += `\n  PDF Content: ${pdfText}`;
                                }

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

        const prompt = `You are an expert educational AI assistant. Analyze a student's performance in a course and generate personalized learning recommendations.

Course: ${courseName}
Course Description: ${courseDescription}

Course Content (includes PDF content and video transcripts where available):
${courseContentText || "No course content available"}

Student Performance Analysis:
- Average Quiz Score: ${avgQuizScore.toFixed(1)}%
- Course Progress: ${progressPercentage}%
- Total Quiz Attempts: ${quizAttempts?.length || 0}

Weak Areas (topics student struggles with):
${weakTopics && weakTopics.length > 0 ? weakTopics.map((t) => `- ${t}`).join("\n") : "- None identified yet"}

Strong Areas (topics student excels at):
${strongTopics && strongTopics.length > 0 ? strongTopics.map((t) => `- ${t}`).join("\n") : "- None identified yet"}

Quiz Performance Details:
${quizAttempts && quizAttempts.length > 0
        ? quizAttempts
              .map(
                  (attempt, i) =>
                      `Quiz ${i + 1}: ${attempt.percentage}% (${attempt.passed ? "Passed" : "Not Passed"})`
              )
              .join("\\n")
        : "No quiz attempts yet"}

Wrong Answers Analysis (Questions answered incorrectly):
${wrongAnswers && wrongAnswers.length > 0
        ? wrongAnswers
              .map(
                  (wrong, i) =>
                      `${i + 1}. Question: "${wrong.question}"\\n   Explanation: ${
                          wrong.explanation || "No explanation available"
                      }`
              )
              .join("\\n\\n")
        : "No wrong answers identified yet"}

Based on this analysis and the course content (including PDF materials and video transcripts), generate personalized learning recommendations. Critically important: focus on the specific wrong answers listed above. For each wrong answer, suggest the student review the specific course section/topic that relates to that question. Provide:

1. A brief performance analysis summary (2-3 sentences)
2. 5-8 specific learning materials/recommendations with:
   - Type: reading, video, practice, review, exercise, or resource
   - Title: Clear, actionable title
   - Description: What the student should do and why it helps
   - Priority: 1 (high), 2 (medium), or 3 (low)
   - Topic: Which course topic/section this relates to

Return ONLY a JSON object with fields: analysis, materials[], weakAreas[], strongAreas[].`;

        const responseText = await chatJsonResponse({
            messages: [
                {
                    role: "system",
                    content: "You are an expert educational AI assistant. Generate personalized learning recommendations in JSON format only.",
                },
                { role: "user", content: prompt },
            ],
            maxTokens: 1800,
            temperature: 0.55,
            responseFormat: { type: "json_object" },
        });

        let recommendations;
        try {
            recommendations = safeJsonParse(responseText);
        } catch (parseError) {
            console.error("Error parsing AI response:", parseError);
            console.error("Response text:", responseText);
            throw new Error("Failed to parse AI-generated recommendations");
        }

        if (!recommendations.materials || !Array.isArray(recommendations.materials)) {
            throw new Error("AI did not generate valid recommendations");
        }

        const materials = recommendations.materials.map((material, index) => {
            if (!material.type || !material.title || !material.description) {
                throw new Error(`Invalid material structure at index ${index}`);
            }
            return {
                type: material.type,
                title: material.title,
                description: material.description,
                url: material.url || null,
                priority: material.priority || 2,
                topic: material.topic || "General",
            };
        });

        return {
            materials,
            analysis: recommendations.analysis || "Performance analysis generated.",
            weakAreas: recommendations.weakAreas || [],
            strongAreas: recommendations.strongAreas || [],
        };
    } catch (error) {
        if (error.message === "OPENAI_QUOTA_EXCEEDED") {
            throw error;
        }
        console.error("Error generating personalized materials:", error);
        throw error;
    }
}

/**
 * Analyze quiz attempts to identify weak and strong topics based on wrong answers
 * @param {Array} quizAttempts - Array of quiz attempts
 * @param {Object} course - Course object with content
 * @returns {Object} Weak and strong topics, wrong answers details
 */
function analyzeQuizPerformance(quizAttempts, course) {
    const weakTopics = [];
    const strongTopics = [];
    const wrongAnswers = [];

    (quizAttempts || []).forEach((attempt) => {
        if (attempt.answers && attempt.answers.length > 0) {
            attempt.answers.forEach((answer) => {
                if (!answer.isCorrect && answer.questionText) {
                    wrongAnswers.push({
                        question: answer.questionText,
                        explanation: answer.explanation || "No explanation available",
                        attemptDate: attempt.submittedAt || attempt.createdAt,
                        score: attempt.percentage,
                    });
                }
            });
        }
    });

    if (course.courseContent && Array.isArray(course.courseContent)) {
        course.courseContent.forEach((section) => {
            const sectionName = section.sectionName || "";
            const sectionKeywords = sectionName.toLowerCase().split(/\s+/);

            let sectionWrongAnswers = 0;
            wrongAnswers.forEach((wrongAnswer) => {
                const questionLower = wrongAnswer.question.toLowerCase();
                const hasSectionKeywords = sectionKeywords.some(
                    (keyword) => keyword.length > 3 && questionLower.includes(keyword)
                );

                if (section.subSection && Array.isArray(section.subSection)) {
                    const hasSubsectionMatch = section.subSection.some((sub) => {
                        const subTitle = (sub.title || "").toLowerCase();
                        const subKeywords = subTitle.split(/\s+/);
                        return subKeywords.some((keyword) => keyword.length > 3 && questionLower.includes(keyword));
                    });
                    if (hasSubsectionMatch) {
                        sectionWrongAnswers++;
                    }
                }

                if (hasSectionKeywords) {
                    sectionWrongAnswers++;
                }
            });

            if (sectionName) {
                const sectionAttempts = (quizAttempts || []).filter(
                    (a) => a.quizId && a.quizId.toString().includes(section._id?.toString())
                );

                let avgScore = 0;
                if (sectionAttempts.length > 0) {
                    avgScore =
                        sectionAttempts.reduce((sum, a) => sum + a.percentage, 0) / sectionAttempts.length;
                } else if (sectionWrongAnswers > 0) {
                    avgScore = 50;
                }

                if (avgScore < 60 || sectionWrongAnswers > 0) {
                    weakTopics.push(sectionName);
                } else if (avgScore >= 80 && sectionWrongAnswers === 0) {
                    strongTopics.push(sectionName);
                }
            }
        });
    }

    return {
        weakTopics: [...new Set(weakTopics)],
        strongTopics: [...new Set(strongTopics)],
        wrongAnswers: wrongAnswers.slice(0, 20),
    };
}

module.exports = {
    generatePersonalizedMaterials,
    analyzeQuizPerformance,
};
