const isLocalFrontend =
    window.location.protocol === "file:" ||
    ["localhost", "127.0.0.1"].includes(window.location.hostname);

const BASE_URL =
    window.API_BASE_URL ||
    (isLocalFrontend ? "http://localhost:5000/api" : `${window.location.origin}/api`);

// =======================
// REGISTER USER
// =======================
async function registerUser(event) {
    event.preventDefault();

    const name = document.getElementById("username").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const role = document.getElementById("role").value;

    try {
        const res = await fetch(`${BASE_URL}/auth/register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, email, password, role })
        });

        const data = await res.json();

        if (res.ok) {
            alert("Registration successful");
            window.location.href = "login.html";
        } else {
            alert(data.message || "Registration failed");
        }

    } catch (error) {
        console.error(error);
        alert("Error connecting to server");
    }
}

// =======================
// LOGIN USER
// =======================
async function loginUser(event) {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const role = document.getElementById("role").value;

    try {
        const res = await fetch(`${BASE_URL}/auth/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email, password, role })
        });

        const data = await res.json();

        if (res.ok && data.token) {
            localStorage.setItem("token", data.token);
            localStorage.setItem("role", data.user.role);

            alert("Login successful");
            window.location.href = "tasks.html";
        } else {
            alert(data.message || "Invalid credentials");
        }

    } catch (error) {
        console.error(error);
        alert("Server error");
    }
}

// =======================
// EVENT LISTENERS
// =======================
document.addEventListener("DOMContentLoaded", () => {

    // Register form
    const registerForm = document.getElementById("register-form");
    if (registerForm) {
        registerForm.addEventListener("submit", registerUser);
    }

    // Login form
    const loginForm = document.getElementById("login-form");
    if (loginForm) {
        loginForm.addEventListener("submit", loginUser);
    }

});
