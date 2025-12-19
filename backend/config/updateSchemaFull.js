import pool from "./db.js";

const updateSchemaFull = async () => {
    try {
        // 1. Stories Table
        await pool.query(`
      CREATE TABLE IF NOT EXISTS stories (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        media_url VARCHAR(255) NOT NULL,
        media_type VARCHAR(20) DEFAULT 'image', -- 'image', 'video'
        created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
        expires_at TIMESTAMPTZ DEFAULT (CURRENT_TIMESTAMP + INTERVAL '24 hours')
      );
    `);

        // 2. Add Columns to Posts (for Scheduled, Communities, Post Types)
        await pool.query(`
      ALTER TABLE posts 
      ADD COLUMN IF NOT EXISTS type VARCHAR(20) DEFAULT 'text', -- 'text', 'image', 'video', 'poll'
      ADD COLUMN IF NOT EXISTS scheduled_at TIMESTAMPTZ,
      ADD COLUMN IF NOT EXISTS community_id INTEGER;
    `);

        // 3. Polls Tables
        await pool.query(`
      CREATE TABLE IF NOT EXISTS poll_options (
        id SERIAL PRIMARY KEY,
        post_id INTEGER REFERENCES posts(id) ON DELETE CASCADE,
        option_text VARCHAR(255) NOT NULL,
        votes_count INTEGER DEFAULT 0
      );

      CREATE TABLE IF NOT EXISTS poll_votes (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        poll_option_id INTEGER REFERENCES poll_options(id) ON DELETE CASCADE,
        post_id INTEGER REFERENCES posts(id) ON DELETE CASCADE,
        created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
        UNIQUE(user_id, post_id) -- One vote per poll per user
      );
    `);

        // 4. Communities Tables
        await pool.query(`
      CREATE TABLE IF NOT EXISTS communities (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) UNIQUE NOT NULL,
        description TEXT,
        cover_image VARCHAR(255),
        created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
        created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS community_members (
        community_id INTEGER REFERENCES communities(id) ON DELETE CASCADE,
        user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        role VARCHAR(20) DEFAULT 'member', -- 'admin', 'moderator', 'member'
        joined_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (community_id, user_id)
      );
    `);

        // 5. Blocks & Reports Tables
        await pool.query(`
      CREATE TABLE IF NOT EXISTS blocked_users (
        blocker_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        blocked_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (blocker_id, blocked_id)
      );

      CREATE TABLE IF NOT EXISTS reports (
        id SERIAL PRIMARY KEY,
        reporter_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        target_id INTEGER NOT NULL, -- post_id, comment_id, or user_id
        target_type VARCHAR(20) NOT NULL, -- 'post', 'comment', 'user'
        reason TEXT NOT NULL,
        status VARCHAR(20) DEFAULT 'pending', -- 'pending', 'resolved', 'dismissed'
        created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
      );
    `);

        console.log("Full Schema Update Completed Successfully");
        process.exit(0);
    } catch (error) {
        console.error("Error updating schema:", error);
        process.exit(1);
    }
};

updateSchemaFull();
