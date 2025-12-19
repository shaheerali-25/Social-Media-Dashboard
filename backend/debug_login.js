
import pool from './config/db.js';

const check = async () => {
    try {
        const res = await pool.query("SELECT * FROM users WHERE email = 'mubarakshaheer6@gmail.com'");
        console.log("Results for mubarakshaheer6@gmail.com:", res.rows.length);
        if (res.rows.length > 0) {
            console.log(JSON.stringify(res.rows[0], null, 2));
        } else {
            const all = await pool.query("SELECT email FROM users");
            console.log("All emails in DB:", all.rows.map(r => r.email));
        }
    } catch (err) {
        console.error("Check error:", err);
    } finally {
        process.exit();
    }
};

check();
