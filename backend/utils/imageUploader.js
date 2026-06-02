const cloudinary = require("cloudinary").v2;

/* ============================================================
   IMAGE / VIDEO UPLOAD  (resource_type: "auto")
   ============================================================ */
const uploadImageToCloudinary = async (file, folder, height, quality) => {
    try {
        if (!file) throw new Error("File is required");
        if (!file.tempFilePath) throw new Error("File missing tempFilePath");

        const cfg = cloudinary.config();
        if (!cfg?.cloud_name) {
            cloudinary.config({
                cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
                api_key: process.env.CLOUDINARY_API_KEY,
                api_secret: process.env.CLOUDINARY_API_SECRET,
            });
        }

        const options = {
            folder: folder || "lms-courses",
            resource_type: "auto",
        };

        if (height) options.height = height;
        if (quality) options.quality = quality;

        console.log("☁️ Uploading image/video...", file.name);

        const result = await cloudinary.uploader.upload(
            file.tempFilePath,
            options
        );

        return result;
    } catch (err) {
        console.error("❌ Cloudinary image/video upload error:", err);
        throw err;
    }
};


/* ============================================================
   PDF UPLOAD (RAW)
   ============================================================ */
const uploadPDFToCloudinary = async (file, folder) => {
    try {
        if (!file) throw new Error("PDF is required");
        if (!file.tempFilePath) throw new Error("File missing tempFilePath");

        const cfg = cloudinary.config();
        if (!cfg?.cloud_name) {
            cloudinary.config({
                cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
                api_key: process.env.CLOUDINARY_API_KEY,
                api_secret: process.env.CLOUDINARY_API_SECRET,
            });
        }

        const options = {
            folder: folder || "lms-courses",
            resource_type: "raw",
            type: "upload",
            use_filename: true,
            unique_filename: false,
            filename_override: file.name,
            overwrite: true,
            access_mode: "public",   // required
            mode: "public",          // ⭐ final fix
        };

        console.log("📄 Uploading RAW PDF...", file.name);

        const result = await cloudinary.uploader.upload(
            file.tempFilePath,
            options
        );

        return result;
    } catch (err) {
        console.error("❌ PDF upload error:", err);
        throw err;
    }
};


/* ============================================================
   DELETE RESOURCE
   ============================================================ */
const deleteResourceFromCloudinary = async (url) => {
    if (!url) return;

    try {
        console.log("🗑️ Deleting Cloudinary resource:", url);
        return await cloudinary.uploader.destroy(url, {
            resource_type: "raw",
        });
    } catch (err) {
        console.error("❌ Error deleting Cloudinary resource:", err);
        throw err;
    }
};


module.exports = {
    uploadImageToCloudinary,
    uploadPDFToCloudinary,
    deleteResourceFromCloudinary,
};
