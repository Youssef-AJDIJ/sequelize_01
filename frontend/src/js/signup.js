import { showMessage } from "./main.js";

const username = document.getElementById("name");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirm-password");
const signupForm = document.getElementById("signup-form");

if (signupForm) {


signupForm.addEventListener("submit", async (e) => {
  e.preventDefault();

    const userData = {
      username: username.value,
      email: email.value,
      password: password.value,
      confirmPassword: confirmPassword.value
    };

    try {
      const response = await fetch("http://localhost:5000/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(userData)
      });

        if (response.ok) {  
            const data = await response.json();
            showMessage(data.message, false);
            // Redirige al usuario a la página de inicio de sesión después del registro exitoso
            window.location.href = "/login";
        }
        else {
            const errorData = await response.json();
            // alert(errorData.message);   
            showMessage(errorData.message, true);
        }
    } catch (error) {
        console.error("Error during signup:", error);
        showMessage("An error occurred during signup. Please try again later.", true);
        //alert("An error occurred during signup. Please try again later.");
    }   
}); 

}