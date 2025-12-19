
import pool from "./config/db.js";

const checkUser = async () => {
    try {
        const res = await pool.query("SELECT * FROM users WHERE username = 'noirscorpio' OR email = 'opdefaulter@gmail.com'");
        if (res.rows.length > 0) {
            console.log("User found:", res.rows[0]);
        } else {
            console.log("User NOT found.");
        }
    } catch (err) {
        console.error("Error querying DB:", err);
    } finally {
        process.exit();
    }
};

checkUser();
