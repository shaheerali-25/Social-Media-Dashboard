import pool from "./config/db.js";

async function verifyDatabase() {
    try {
        const client = await pool.connect();
        console.log("✅ SUCCESS: Handshake with database established.");

        // Check tables
        const tableQuery = `
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
      ORDER BY table_name;
    `;
        const tables = await pool.query(tableQuery);
        console.log(`\n📋 Found ${tables.rows.length} tables:`);
        tables.rows.forEach(row => console.log(` - ${row.table_name}`));

        // Check data counts for key tables
        const counts = [];
        const mainTables = ['users', 'posts', 'follows', 'messages', 'communities'];

        for (const table of mainTables) {
            try {
                const countRes = await pool.query(`SELECT COUNT(*) FROM ${table}`);
                counts.push({ table, count: countRes.rows[0].count });
            } catch (e) {
                counts.push({ table, count: 'Error fetching (Table might be missing or empty)' });
            }
        }

        console.log("\n📊 Current Data Summary:");
        counts.forEach(stat => console.log(` - ${stat.table.padEnd(12)}: ${stat.count} records`));

        client.release();
        process.exit(0);
    } catch (err) {
        console.error("❌ ERROR: Could not connect to the database.");
        console.error(err.message);
        process.exit(1);
    }
}

verifyDatabase();
