import pool from "./config/db.js";

const checkTables = async () => {
    try {
        const res = await pool.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public' 
      ORDER BY table_name;
    `);

        if (res.rows.length === 0) {
            console.log("No tables found in the database.");
        } else {
            console.log("Existing tables:");
            res.rows.forEach(row => {
                console.log(`- ${row.table_name}`);
            });
        }
    } catch (err) {
        console.error("Error checking tables:", err);
    } finally {
        pool.end();
    }
};

checkTables();
