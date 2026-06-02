// ----------------------------
// PrismEDU / StudyNotion Backend
// Stabilized + Production-ready
// ----------------------------

const express = require("express");
const app = express();
require("dotenv").config();

const fileUpload = require("express-fileupload");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const os = require("os");
const path = require("path");
const fs = require("fs");
const helmet = require("helmet");
const compression = require("compression");

// ----------------------------
// Database + Cloudinary
// ----------------------------
const { connectDB } = require("./config/database");
const { cloudinaryConnect } = require("./config/cloudinary");
const { loadConfig } = require("./config/env");

const config = loadConfig();

// ----------------------------
// Routes
// ----------------------------
const userRoutes = require("./routes/user");
const profileRoutes = require("./routes/profile");
const paymentRoutes = require("./routes/payments");
const courseRoutes = require("./routes/course");
const quizRoutes = require("./routes/quiz");
const recommendationRoutes = require("./routes/recommendations");
const categoryRoutes = require("./routes/Category");
const assignmentRoutes = require("./routes/assignment");
const enrollmentRoutes = require("./routes/enrollment");

// ----------------------------
// Process-level safeguards
// ----------------------------
process.on("unhandledRejection", (reason) => {
    console.error("Unhandled promise rejection:", reason);
});

process.on("uncaughtException", (err) => {
    console.error("Uncaught exception:", err);
});

// ----------------------------
// TEMP DIRECTORY FIX (Windows / Linux Safe)
// ----------------------------
const getTempDir = () => {
    const systemTemp = os.tmpdir();
    const projectTemp = path.join(systemTemp, "prismedu-uploads");

    if (!fs.existsSync(projectTemp)) {
        fs.mkdirSync(projectTemp, { recursive: true });
        console.log("Created temp dir:", projectTemp);
    }

    return projectTemp;
};

const TEMP_DIR = getTempDir();
console.log("Using temp dir:", TEMP_DIR);

// ----------------------------
// IMPORTANT ORDER
// fileUpload MUST COME BEFORE express.json()
// ----------------------------
app.use(
    fileUpload({
        useTempFiles: true,
        tempFileDir: TEMP_DIR,
        createParentPath: true,
    })
);

app.disable("x-powered-by");
app.use(helmet());
app.use(compression());
app.use(express.json({ limit: "16mb" }));
app.use(express.urlencoded({ extended: true, limit: "16mb" }));
app.use(cookieParser());
app.use(
    cors({
        origin: (origin, callback) => {
            if (!origin || config.corsOrigins === "*") {
                return callback(null, true);
            }
            if (config.corsOrigins.includes(origin)) {
                return callback(null, true);
            }
            return callback(new Error("Not allowed by CORS"));
        },
        credentials: true,
    })
);

// ----------------------------
// Initialize DB + Cloudinary
// ----------------------------
connectDB();
cloudinaryConnect();

// ----------------------------
// Mount API Routes
// ----------------------------
app.use("/api/v1/auth", userRoutes);
app.use("/api/v1/profile", profileRoutes);
app.use("/api/v1/payment", paymentRoutes);
app.use("/api/v1/course", courseRoutes);
app.use("/api/v1/quiz", quizRoutes);
app.use("/api/v1/recommendations", recommendationRoutes);
app.use("/api/v1/category", categoryRoutes);
app.use("/api/v1/assignment", assignmentRoutes);
app.use("/api/v1/enrollment", enrollmentRoutes);

// ----------------------------
// Serve frontend build in production
// ----------------------------
const FRONTEND_BUILD = path.join(__dirname, "public");
if (config.nodeEnv === "production" && fs.existsSync(FRONTEND_BUILD)) {
    app.use(express.static(FRONTEND_BUILD));
    app.get("*", (req, res, next) => {
        if (req.originalUrl.startsWith("/api")) return next();
        return res.sendFile(path.join(FRONTEND_BUILD, "index.html"));
    });
}

// ----------------------------
// Test Route
// ----------------------------
app.get("/", (req, res) => {
    res.send(`
    <div style="font-family: sans-serif; padding: 20px;">
      <h2>PrismEDU Backend Running</h2>
      <p>Server Status: OK</p>
      <p>Connected Routes:</p>
      <ul>
        <li>/api/v1/auth</li>
        <li>/api/v1/profile</li>
        <li>/api/v1/payment</li>
        <li>/api/v1/course</li>
        <li>/api/v1/quiz</li>
        <li>/api/v1/recommendations</li>
        <li>/api/v1/category</li>
        <li>/api/v1/assignment</li>
        <li>/api/v1/enrollment</li>
      </ul>
    </div>
  `);
});

// ----------------------------
// Global Error Handler
// ----------------------------
app.use((err, req, res, next) => {
    console.error("SERVER ERROR:", err);
    res.status(500).json({
        success: false,
        message: "Internal Server Error",
        error: err.message,
    });
});

// ----------------------------
// Start Server
// ----------------------------
app.listen(config.port, () => {
    console.log(`Server running on port ${config.port}`);
});
