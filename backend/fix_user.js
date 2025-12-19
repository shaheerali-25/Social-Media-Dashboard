
import pool from './config/db.js';
import bcrypt from 'bcrypt';

const fix = async () => {
    try {
        const id = 13;
        const newEmail = 'mubarakshaheer6@gmail.com';
        const newUsername = 'shaheer11';

        // Update user
        await pool.query("UPDATE users SET email = $1, username = $2 WHERE id = $3", [newEmail, newUsername, id]);
        console.log(`Updated user ${id} to email: ${newEmail}, username: ${newUsername}`);

        // Check password match for common candidates
        const res = await pool.query("SELECT password FROM users WHERE id = $1", [id]);
        const hash = res.rows[0].password;

        const passwords = ['Qwerty@11', 'Qwerty12@'];
        for (const p of passwords) {
            const match = await bcrypt.compare(p, hash);
            console.log(`Password '${p}' matches? ${match}`);
        }

    } catch (e) {
        console.error(e);
    } finally {
        process.exit();
    }
};

fix();
