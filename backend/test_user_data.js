
const testRegister = async () => {
    const userData = {
        name: "Shaheer",
        username: "Shaheer11",
        email: "mubarakshaheer6@gmail.com",
        password: "Qwerty@11"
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
