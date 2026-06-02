const OpenAI = require("openai");

let cachedClient = null;

function getOpenAIClient() {
    if (cachedClient) return cachedClient;
    if (!process.env.OPENAI_API_KEY) {
        throw new Error("OPENAI_API_KEY is not set in environment variables");
    }
    cachedClient = new OpenAI({
        apiKey: process.env.OPENAI_API_KEY,
        timeout: 30_000,
    });
    return cachedClient;
}

function stripMarkdown(text) {
    if (!text) return "";
    return text
        .replace(/```(json)?/gi, "")
        .replace(/```/g, "")
        .trim();
}

function safeJsonParse(text) {
    const cleaned = stripMarkdown(text || "");
    const arrayMatch = cleaned.match(/\[[\s\S]*\]/);
    const objectMatch = cleaned.match(/\{[\s\S]*\}/);
    const candidate = arrayMatch ? arrayMatch[0] : objectMatch ? objectMatch[0] : cleaned;
    return JSON.parse(candidate);
}

async function chatJsonResponse({
    messages,
    model = "gpt-3.5-turbo",
    maxTokens = 2000,
    temperature = 0.7,
    responseFormat = null,
}) {
    const client = getOpenAIClient();
    try {
        const completion = await client.chat.completions.create({
            model,
            messages,
            temperature,
            max_tokens: maxTokens,
            ...(responseFormat ? { response_format: responseFormat } : {}),
        });
        return completion.choices[0].message.content;
    } catch (err) {
        if (err.code === "insufficient_quota" || err.type === "insufficient_quota") {
            throw new Error("OPENAI_QUOTA_EXCEEDED");
        }
        throw err;
    }
}

module.exports = {
    getOpenAIClient,
    safeJsonParse,
    chatJsonResponse,
};
