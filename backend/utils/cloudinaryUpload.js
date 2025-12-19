import fs from "fs";
import path from "path";
import { v4 as uuidv4 } from "uuid";
import cloudinary from "../config/cloudinary.js";

const UPLOADS_DIR = "uploads";

// Ensure uploads directory exists
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

export const uploadToCloudinary = (buffer) => {
  return new Promise((resolve, reject) => {
    // Check if Cloudinary is configured
    const isCloudinaryConfigured =
      process.env.CLOUDINARY_CLOUD_NAME &&
      process.env.CLOUDINARY_API_KEY &&
      process.env.CLOUDINARY_API_SECRET;

    if (!isCloudinaryConfigured || process.env.USE_LOCAL_STORAGE === "true") {
      // Fallback to local storage
      try {
        const filename = `${uuidv4()}.jpg`; // Assuming jpg or generic
        const filepath = path.join(UPLOADS_DIR, filename);

        fs.writeFileSync(filepath, buffer);

        // Construct local URL
        // Note: In production this should be the full domain
        const baseUrl = process.env.BASE_URL || `http://localhost:${process.env.PORT || 5000}`;
        const localUrl = `${baseUrl}/uploads/${filename}`;

        return resolve({
          secure_url: localUrl,
          public_id: filename,
        });
      } catch (err) {
        return reject(err);
      }
    }

    // Use Cloudinary
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: "social-media-dashboard",
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );
    uploadStream.end(buffer);
  });
};
