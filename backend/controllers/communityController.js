import pool from "../config/db.js";

export const createCommunity = async (req, res, next) => {
    const { name, description } = req.body;
    const userId = req.user.id;

    try {
        const query = `
            INSERT INTO communities (name, description, created_by)
            VALUES ($1, $2, $3)
            RETURNING *
        `;
        const result = await pool.query(query, [name, description, userId]);
        const community = result.rows[0];

        // Automatically join as admin
        await pool.query(
            `INSERT INTO community_members (community_id, user_id, role) VALUES ($1, $2, $3)`,
            [community.id, userId, 'admin']
        );

        res.status(201).json({ status: "success", data: community });
    } catch (error) {
        next(error);
    }
};

export const joinCommunity = async (req, res, next) => {
    const { id: communityId } = req.params;
    const userId = req.user.id;

    try {
        await pool.query(
            `INSERT INTO community_members (community_id, user_id) VALUES ($1, $2) ON CONFLICT DO NOTHING`,
            [communityId, userId]
        );
        res.status(200).json({ status: "success", message: "Joined community successfully" });
    } catch (error) {
        next(error);
    }
};

export const getCommunities = async (req, res, next) => {
    try {
        const result = await pool.query(`SELECT * FROM communities ORDER BY created_at DESC`);
        res.status(200).json({ status: "success", data: result.rows });
    } catch (error) {
        next(error);
    }
};
