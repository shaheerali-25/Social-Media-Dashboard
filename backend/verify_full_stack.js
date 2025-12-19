
// using native fetch

const BASE_URL = 'http://localhost:5000/api/auth';

async function testAuthFlow() {
    const username = `user_${Date.now()}`;
    const user = {
        name: "Test User",
        username: username,
        email: `${username}@test.com`,
        password: "password123"
    };

    console.log(`1. Registering user ${username}...`);
    try {
        const regRes = await fetch(`${BASE_URL}/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(user)
        });
        const regData = await regRes.json();

        if (!regRes.ok) {
            console.error('Registration Failed:', regData);
            process.exit(1);
        }
        console.log('Registration Success:', regData);

        console.log('2. Logging in...');
        const loginRes = await fetch(`${BASE_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: user.email, password: user.password })
        });
        const loginData = await loginRes.json();

        if (!loginRes.ok) {
            console.error('Login Failed:', loginData);
            process.exit(1);
        }
        console.log('Login Success:', loginData.success);

        // Extract cookies? Node-fetch doesn't save cookies automatically by default like a browser
        // But we just need to know the API responds 200 OK
        console.log('✅ Backend API is fully functional for Auth Flow.');

    } catch (error) {
        console.error('❌ Connection Error:', error);
        process.exit(1);
    }
}

testAuthFlow();
