import pool from "../config/db.js";

export const blockUser = async (req, res, next) => {
    const blockerId = req.user.id;
    const { userId: blockedId } = req.body;

    if (blockerId === blockedId) {
        return res.status(400).json({ status: "error", message: "You cannot block yourself" });
    }

    try {
        await pool.query(
            `INSERT INTO blocked_users (blocker_id, blocked_id) VALUES ($1, $2) ON CONFLICT DO NOTHING`,
            [blockerId, blockedId]
        );
        res.status(200).json({ status: "success", message: "User blocked successfully" });
    } catch (error) {
        next(error);
    }
};

export const unblockUser = async (req, res, next) => {
    const blockerId = req.user.id;
    const { userId: blockedId } = req.params;

    try {
        await pool.query(
            `DELETE FROM blocked_users WHERE blocker_id = $1 AND blocked_id = $2`,
            [blockerId, blockedId]
        );
        res.status(200).json({ status: "success", message: "User unblocked successfully" });
    } catch (error) {
        next(error);
    }
};

export const reportContent = async (req, res, next) => {
    const reporterId = req.user.id;
    const { target_id, target_type, reason } = req.body;

    try {
        const query = `
            INSERT INTO reports (reporter_id, target_id, target_type, reason)
            VALUES ($1, $2, $3, $4)
            RETURNING *
        `;
        const result = await pool.query(query, [reporterId, target_id, target_type, reason]);
        res.status(201).json({ status: "success", data: result.rows[0], message: "Report submitted successfully" });
    } catch (error) {
        next(error);
    }
};
