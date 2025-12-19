
import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pg;

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
});

async function testConnection() {
    try {
        console.log("Testing connection with:");
        console.log(`User: ${process.env.DB_USER}`);
        console.log(`Host: ${process.env.DB_HOST}`);
        console.log(`DB: ${process.env.DB_NAME}`);

        const client = await pool.connect();
        console.log('✅ Database connection successful!');
        const res = await client.query('SELECT NOW()');
        console.log('Test query result:', res.rows[0]);
        client.release();
        await pool.end();
    } catch (err) {
        console.error('❌ Database connection error:', err);
        process.exit(1);
    }
}

testConnection();
