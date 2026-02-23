import { showMessage } from "./main.js";


const email = document.getElementById("email");
const password = document.getElementById("password");
const loginForm = document.getElementById("login-form");

if (loginForm) {
loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();
    const loginData = {
      email: email.value,
      password: password.value
    };
    
    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
          
        },
        body: JSON.stringify(loginData),
        credentials: "include"
      });
        if (response.ok) {  
            const data = await response.json();
            showMessage(data.message, false);

            // Redirige al usuario a la página de inicio después del inicio de sesión exitoso
            window.location.href = "/";
        }
        else {
            const errorData = await response.json();
            showMessage(errorData.message, true);
        }
    } catch (error) {
        console.error("Error during login:", error);
        showMessage("An error occurred during login. Please try again later.", true);
    }
});
}