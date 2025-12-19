
import pool from './config/db.js';

const run = async () => {
    try {
        const res = await pool.query("SELECT id, email, created_at FROM users WHERE email LIKE '%mubarakshaheer%'");
        console.log(JSON.stringify(res.rows, null, 2));
    } catch (e) { console.error(e); }
    finally { process.exit(); }
};
run();
