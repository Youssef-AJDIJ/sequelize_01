import "./signup.js"
import "./login.js"

export function showMessage(message, isError = false) {    
    const messageElement = document.getElementById("showError");
    messageElement.textContent = message;
    messageElement.className = isError ? "text-red-500" : "text-green-500";
    
}

async function checkAuth() {
    try {
        const response = await fetch("http://localhost:5000/api/auth/check-session", {
            method: "GET",
            credentials: "include" // ¡Esto envía la cookie de sesión!
        });

        const data = await response.json();

        if (!data.isLoggedIn) {
            // Si no está logueado, mandamos a login
            window.location.href = "/login";
        } else {
            console.log("Bienvenido,", data.user.username);
            // Aquí puedes mostrar el nombre en la UI
        }
    } catch (error) {
        console.error("Error verificando sesión", error);
    }
}

// Solo ejecutamos si NO estamos ya en la página de login
if (window.location.pathname !== "/login") {
    checkAuth();
}