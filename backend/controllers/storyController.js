import pool from "../config/db.js";
import { uploadToCloudinary } from "../utils/cloudinaryUpload.js";

export const createStory = async (req, res, next) => {
    const userId = req.user.id;
    const { media_type } = req.body;
    const file = req.file;

    try {
        if (!file) {
            return res.status(400).json({ status: "error", message: "Please upload a file" });
        }

        const uploadResult = await uploadToCloudinary(file.buffer);
        const media_url = uploadResult.secure_url;

        const query = `
      INSERT INTO stories (user_id, media_url, media_type)
      VALUES ($1, $2, $3)
      RETURNING *
    `;
        const result = await pool.query(query, [userId, media_url, media_type || 'image']);

        res.status(201).json({ status: "success", data: result.rows[0] });
    } catch (error) {
        next(error);
    }
};

export const getStories = async (req, res, next) => {
    try {
        const query = `
      SELECT s.*, u.username, u.avatar, u.name
      FROM stories s
      JOIN users u ON s.user_id = u.id
      WHERE s.expires_at > CURRENT_TIMESTAMP
      ORDER BY s.created_at DESC
    `;
        const result = await pool.query(query);

        // Group stories by user
        const groupedStories = result.rows.reduce((acc, story) => {
            const { user_id, username, avatar, name, ...storyData } = story;
            if (!acc[user_id]) {
                acc[user_id] = {
                    user: { id: user_id, username, avatar, name },
                    stories: []
                };
            }
            acc[user_id].stories.push(storyData);
            return acc;
        }, {});

        res.status(200).json({ status: "success", data: Object.values(groupedStories) });
    } catch (error) {
        next(error);
    }
};

export const deleteStory = async (req, res, next) => {
    const { id } = req.params;
    const userId = req.user.id;

    try {
        const query = `DELETE FROM stories WHERE id = $1 AND user_id = $2 RETURNING *`;
        const result = await pool.query(query, [id, userId]);

        if (result.rowCount === 0) {
            return res.status(404).json({ status: "error", message: "Story not found or unauthorized" });
        }

        res.status(200).json({ status: "success", message: "Story deleted successfully" });
    } catch (error) {
        next(error);
    }
};
