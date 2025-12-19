
const testValidation = async () => {
    const userData = {
        name: "Test User",
        username: "ab", // Too short, should fail
        email: "test@example.com",
        password: "password123"
    };

    try {
        console.log("Attempting invalid registration...");
        const res = await fetch('http://localhost:5000/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userData)
        });

        const data = await res.json();
        console.log("Status:", res.status);
        console.log("Response Keys:", Object.keys(data));
        console.log("Response:", data);

        if (data.message) {
            console.log("SUCCESS: Response has 'message' key.");
        } else {
            console.error("FAILURE: Response missing 'message' key.");
        }

    } catch (error) {
        console.error("Script error:", error);
    }
};

testValidation();
