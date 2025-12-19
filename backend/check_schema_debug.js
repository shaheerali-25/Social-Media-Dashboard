
import pool from "./config/db.js";

const checkSchema = async () => {
    try {
        const res = await pool.query(`
      SELECT column_name, data_type 
      FROM information_schema.columns 
      WHERE table_name = 'users';
    `);
        console.log("Users table columns:");
        res.rows.forEach(row => {
            console.log(`- ${row.column_name} (${row.data_type})`);
        });

        // Check for specific columns we need
        const required = ['verification_token', 'verification_expires', 'email_verified'];
        const existing = res.rows.map(r => r.column_name);
        const missing = required.filter(c => !existing.includes(c));

        if (missing.length > 0) {
            console.error("MISSING COLUMNS:", missing);
        } else {
            console.log("All required columns present.");
        }
    } catch (err) {
        console.error("Error checking schema:", err);
    } finally {
        process.exit();
    }
};

checkSchema();
