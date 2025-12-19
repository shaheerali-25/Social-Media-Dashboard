
import pool from './config/db.js';

const check = async () => {
    try {
        const res = await pool.query("SELECT id, name, username, email, password FROM users ORDER BY created_at DESC LIMIT 5");
        console.log("Last 5 registered users:");
        res.rows.forEach(u => {
            console.log(`ID: ${u.id}, Name: ${u.name}, Username: ${u.username}, Email: ${u.email}`);
        });
    } catch (err) {
        console.error("Check error:", err);
    } finally {
        process.exit();
    }
};

check();
