const REQUIRED = ["DATABASE_URL", "JWT_SECRET"];

function parseAllowedOrigins(raw) {
    if (!raw || raw.trim() === "" || raw.trim() === "*") {
        return "*";
    }
    return raw
        .split(",")
        .map((o) => o.trim())
        .filter(Boolean);
}

function loadConfig() {
    const missing = REQUIRED.filter((key) => !process.env[key]);
    if (missing.length > 0) {
        console.warn(
            `[config] Missing required environment variables: ${missing.join(
                ", "
            )}.`
        );
    }

    return {
        port: Number(process.env.PORT || 5000),
        corsOrigins: parseAllowedOrigins(process.env.CORS_ORIGINS || "*"),
        nodeEnv: process.env.NODE_ENV || "development",
        logLevel: process.env.LOG_LEVEL || "info",
    };
}

module.exports = { loadConfig };
