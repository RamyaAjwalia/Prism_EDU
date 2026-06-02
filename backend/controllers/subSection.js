const Section = require("../models/section");
const SubSection = require("../models/subSection");

const {
    uploadImageToCloudinary,
    uploadPDFToCloudinary,
} = require("../utils/imageUploader");

const { extractTextFromPDFFile } = require("../utils/pdfExtractor");
const { transcribeVideoFile } = require("../utils/videoTranscriber");


// ========================================================
// ⭐ CREATE SUBSECTION (Video OR PDF)
// ========================================================
exports.createSubSection = async (req, res) => {
    try {
        console.log("📥 CREATE SUBSECTION:", req.body);

        const { title, description, sectionId } = req.body;

        if (!title || !description || !sectionId) {
            return res.status(400).json({
                success: false,
                message: "Title, description & sectionId required",
            });
        }

        // Support both names (video/videoFile) (pdf/pdfFile)
        const videoFile =
            req.files?.video ||
            req.files?.videoFile ||
            null;

        const pdfFile =
            req.files?.pdf ||
            req.files?.pdfFile ||
            null;

        if (!videoFile && !pdfFile) {
            return res.status(400).json({
                success: false,
                message: "Upload at least a video or PDF",
            });
        }

        const folder = process.env.FOLDER_NAME || "lms-courses";

        let videoUrl = null;
        let pdfUrl = null;
        let duration = null;
        let pdfTextContent = null;

        // ---------------------- VIDEO ----------------------
        if (videoFile) {
            console.log("📹 Uploading video...");
            const uploadVideo = await uploadImageToCloudinary(videoFile, folder);
            videoUrl = uploadVideo.secure_url;
            duration = uploadVideo.duration || null;
        }

        // ---------------------- PDF ------------------------
        if (pdfFile) {
            console.log("📄 Uploading RAW PDF...");
            const uploadPDF = await uploadPDFToCloudinary(pdfFile, folder);
            pdfUrl = uploadPDF.secure_url;

            try {
                pdfTextContent = await extractTextFromPDFFile(pdfFile);
            } catch (err) {
                console.log("⚠ PDF extract failed:", err.message);
            }
        }

        // Create subsection
        const subSection = await SubSection.create({
            title,
            description,
            timeDuration: duration,
            videoUrl,
            pdfUrl,
            pdfTextContent,
        });

        // Push subsection ID into section
        const updatedSection = await Section.findByIdAndUpdate(
            sectionId,
            { $push: { subSection: subSection._id } },
            { new: true }
        ).populate("subSection");

        res.status(200).json({
            success: true,
            message: "Subsection created successfully",
            data: updatedSection,
        });

    } catch (err) {
        console.error("❌ CREATE SUBSECTION ERROR:", err);
        res.status(500).json({
            success: false,
            message: "Failed to create subsection",
            error: err.message,
        });
    }
};


// ========================================================
// ⭐ UPDATE SUBSECTION
// ========================================================
exports.updateSubSection = async (req, res) => {
    try {
        const { sectionId, subSectionId, title, description } = req.body;

        if (!subSectionId) {
            return res.status(400).json({
                success: false,
                message: "subSectionId missing",
            });
        }

        const subsection = await SubSection.findById(subSectionId);

        if (!subsection) {
            return res.status(404).json({
                success: false,
                message: "Subsection not found",
            });
        }

        // Update simple fields
        if (title) subsection.title = title;
        if (description) subsection.description = description;

        // Support both names
        const videoFile =
            req.files?.video ||
            req.files?.videoFile ||
            null;

        const pdfFile =
            req.files?.pdf ||
            req.files?.pdfFile ||
            null;

        const folder = process.env.FOLDER_NAME || "lms-courses";

        // ---------------------- VIDEO ----------------------
        if (videoFile) {
            const uploadVideo = await uploadImageToCloudinary(videoFile, folder);
            subsection.videoUrl = uploadVideo.secure_url;
            subsection.timeDuration = uploadVideo.duration || null;
        }

        // ---------------------- PDF ------------------------
        if (pdfFile) {
            const uploadPDF = await uploadPDFToCloudinary(pdfFile, folder);
            subsection.pdfUrl = uploadPDF.secure_url;

            try {
                subsection.pdfTextContent = await extractTextFromPDFFile(pdfFile);
            } catch (err) {
                console.log("⚠ PDF extract failed:", err.message);
            }
        }

        await subsection.save();

        const updatedSection = await Section.findById(sectionId).populate("subSection");

        res.status(200).json({
            success: true,
            message: "Subsection updated",
            data: updatedSection,
        });

    } catch (err) {
        console.error("❌ UPDATE SUBSECTION ERROR:", err);
        res.status(500).json({
            success: false,
            message: "Failed to update subsection",
            error: err.message,
        });
    }
};


// ========================================================
// ⭐ DELETE SUBSECTION
// ========================================================
exports.deleteSubSection = async (req, res) => {
    try {
        const { subSectionId, sectionId } = req.body;

        await Section.findByIdAndUpdate(sectionId, {
            $pull: { subSection: subSectionId },
        });

        await SubSection.findByIdAndDelete(subSectionId);

        const updatedSection = await Section.findById(sectionId).populate("subSection");

        res.status(200).json({
            success: true,
            message: "Subsection deleted",
            data: updatedSection,
        });

    } catch (err) {
        console.error("❌ DELETE SUBSECTION ERROR:", err);
        res.status(500).json({
            success: false,
            message: "Error deleting subsection",
            error: err.message,
        });
    }
};
