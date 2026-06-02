const fs = require("fs");
const https = require("https");
const http = require("http");
const os = require("os");
const path = require("path");
const { getOpenAIClient } = require("./openaiClient");

const WHISPER_MODEL = "whisper-1";

async function transcribeWithClient(client, filePath) {
    const transcription = await client.audio.transcriptions.create({
        file: fs.createReadStream(filePath),
        model: WHISPER_MODEL,
        language: "en",
    });
    return transcription.text || "";
}

/**
 * Transcribe video using OpenAI Whisper API
 * @param {String} videoUrl - URL of the video file (must be accessible)
 * @param {String} videoFilePath - Optional local file path to video
 * @returns {Promise<String>} Transcribed text
 */
async function transcribeVideo(videoUrl, videoFilePath = null) {
    try {
        const client = getOpenAIClient();

        if (videoFilePath && fs.existsSync(videoFilePath)) {
            try {
                return await transcribeWithClient(client, videoFilePath);
            } catch (apiError) {
                if (apiError.code === "insufficient_quota" || apiError.type === "insufficient_quota") {
                    throw new Error("OPENAI_QUOTA_EXCEEDED");
                }
                throw apiError;
            }
        }

        if (videoUrl) {
            const tempFilePath = path.join(os.tmpdir(), `video_${Date.now()}.mp4`);

            return new Promise((resolve, reject) => {
                const protocol = videoUrl.startsWith("https:") ? https : http;
                const file = fs.createWriteStream(tempFilePath);

                protocol
                    .get(videoUrl, (response) => {
                        if (response.statusCode !== 200) {
                            reject(new Error(`Failed to download video: ${response.statusCode}`));
                            return;
                        }

                        response.pipe(file);

                        file.on("finish", async () => {
                            file.close();
                            try {
                                const text = await transcribeWithClient(client, tempFilePath);
                                fs.unlinkSync(tempFilePath);
                                resolve(text);
                            } catch (error) {
                                if (fs.existsSync(tempFilePath)) {
                                    fs.unlinkSync(tempFilePath);
                                }
                                if (error.code === "insufficient_quota" || error.type === "insufficient_quota") {
                                    reject(new Error("OPENAI_QUOTA_EXCEEDED"));
                                } else {
                                    reject(error);
                                }
                            }
                        });
                    })
                    .on("error", (err) => {
                        if (fs.existsSync(tempFilePath)) {
                            fs.unlinkSync(tempFilePath);
                        }
                        reject(err);
                    });
            });
        }

        throw new Error("Either videoUrl or videoFilePath must be provided");
    } catch (error) {
        if (error.message === "OPENAI_QUOTA_EXCEEDED") {
            throw error;
        }
        console.error("Error transcribing video:", error);
        throw new Error("Failed to transcribe video: " + error.message);
    }
}

/**
 * Transcribe video from file object (from express-fileupload)
 * @param {Object} videoFile - File object from req.files
 * @returns {Promise<String>} Transcribed text
 */
async function transcribeVideoFile(videoFile) {
    try {
        if (!videoFile) {
            throw new Error("Video file is required");
        }

        const filePath = videoFile.tempFilePath || videoFile.path;
        if (!filePath || !fs.existsSync(filePath)) {
            throw new Error("Video file not found. Make sure file upload middleware is configured correctly.");
        }

        return await transcribeVideo(null, filePath);
    } catch (error) {
        console.error("Error transcribing video file:", error);
        throw error;
    }
}

module.exports = {
    transcribeVideo,
    transcribeVideoFile,
};
