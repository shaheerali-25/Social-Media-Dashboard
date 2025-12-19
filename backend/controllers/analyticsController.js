import pool from "../config/db.js";

export const getUserAnalytics = async (req, res, next) => {
    const userId = req.user.id;

    try {
        // Simple aggregate analytics
        const postsCount = await pool.query(`SELECT COUNT(*) FROM posts WHERE user_id = $1`, [userId]);
        const followsCount = await pool.query(`SELECT followers_count, following_count FROM users WHERE id = $1`, [userId]);
        const totalLikes = await pool.query(`
            SELECT SUM(likes_count) FROM posts WHERE user_id = $1
        `, [userId]);

        const analytics = {
            total_posts: parseInt(postsCount.rows[0].count),
            followers: followsCount.rows[0].followers_count,
            following: followsCount.rows[0].following_count,
            total_likes_received: parseInt(totalLikes.rows[0].sum || 0)
        };

        res.status(200).json({ status: "success", data: analytics });
    } catch (error) {
        next(error);
    }
};
