
import pool from './config/db.js';

const cleanup = async () => {
    try {
        const res = await pool.query("DELETE FROM users WHERE username = 'shaheer11' OR email = 'mubarakshaheer6@gmail.com'");
        console.log(`Deleted ${res.rowCount} users.`);

        const res2 = await pool.query("DELETE FROM users WHERE username LIKE 'user_%'");
        console.log(`Deleted ${res2.rowCount} test users.`);

    } catch (err) {
        console.error("Cleanup error:", err);
    } finally {
        process.exit();
    }
};

cleanup();
