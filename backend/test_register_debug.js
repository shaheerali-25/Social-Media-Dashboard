
const testRegister = async () => {
    const uniqueId = Date.now();
    const userData = {
        name: "Test User",
        username: `user_${uniqueId}`,
        email: `user_${uniqueId}@example.com`,
        password: "password123"
    };

    try {
        console.log("Attempting registration with:", userData);
        const res = await fetch('http://localhost:5000/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userData)
        });

        const data = await res.json();
        console.log("Status:", res.status);
        console.log("Response:", data);

    } catch (error) {
        console.error("Registration script error:", error);
    }
};

testRegister();
