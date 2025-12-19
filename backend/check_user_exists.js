
import pool from './config/db.js';

const check = async () => {
    try {
        const res = await pool.query("SELECT id, name, username, email, password FROM users WHERE email = 'mubarakshaheer6@gmail.com' OR username = 'Shaheer11'");
        console.log("Found users:", res.rows.length);
        if (res.rows.length > 0) {
            res.rows.forEach(u => {
                console.log(`ID: ${u.id}, Name: ${u.name}, Username: ${u.username}, Email: ${u.email}`);
            });
        }
    } catch (err) {
        console.error("Check error:", err);
    } finally {
        process.exit();
    }
};

check();
