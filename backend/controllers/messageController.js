import pool from "../config/db.js";
import { getIO } from "../utils/socket.js";

export const getConversations = async (req, res, next) => {
    const currentUserId = req.user.id;
    try {
        const query = `
        SELECT DISTINCT ON (u.id)
            u.id,
            u.name,
            u.username,
            u.avatar,
            m.content as last_message,
            m.created_at as last_message_time,
            m.sender_id,
            m.is_read
        FROM users u
        JOIN messages m ON (u.id = m.sender_id AND m.receiver_id = $1) OR (u.id = m.receiver_id AND m.sender_id = $1)
        ORDER BY u.id, m.created_at DESC
    `;

        const result = await pool.query(query, [currentUserId]);

        // Sort by most recent
        const conversations = result.rows.sort((a, b) => new Date(b.last_message_time) - new Date(a.last_message_time));

        res.status(200).json({ status: "success", data: conversations });
    } catch (error) {
        next(error);
    }
};

export const getMessages = async (req, res, next) => {
    const currentUserId = req.user.id;
    const { userId } = req.params;

    try {
        const query = `
            SELECT * FROM messages 
            WHERE (sender_id = $1 AND receiver_id = $2) 
               OR (sender_id = $2 AND receiver_id = $1) 
            ORDER BY created_at ASC
        `;
        const result = await pool.query(query, [currentUserId, userId]);

        // Mark as read
        await pool.query(`UPDATE messages SET is_read = true WHERE sender_id = $1 AND receiver_id = $2`, [userId, currentUserId]);

        res.status(200).json({ status: "success", data: result.rows });
    } catch (error) {
        next(error);
    }
}

export const sendMessage = async (req, res, next) => {
    const senderId = req.user.id;
    const { userId } = req.params; // receiver
    const { content } = req.body;

    try {
        const query = `
            INSERT INTO messages (sender_id, receiver_id, content) 
            VALUES ($1, $2, $3) 
            RETURNING *
        `;
        const result = await pool.query(query, [senderId, userId, content]);
        const message = result.rows[0];

        // Emit socket event
        try {
            const io = getIO();
            io.to(userId.toString()).emit("receive_message", message);
        } catch (e) {
            console.error("Socket emit failed", e);
        }

        res.status(201).json({ status: "success", data: message });
    } catch (error) {
        next(error);
    }
}
