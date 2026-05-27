import { obtenerDatos } from "./04-db.js";

const loginForm = document.getElementById("login-form");
const errorMessage = document.getElementById("error-message");

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const emailInput = document.getElementById("email").value;
  const passwordInput = document.getElementById("password").value;
  const usuarios = obtenerDatos("usuarios");

  const usuarioValido = usuarios.find(
    (user) => user.email === emailInput && user.password === passwordInput,
  );

  if (usuarioValido) {
    localStorage.setItem("sesionActiva", "true");
    window.location.href = "04-admin.html";
  } else {
    errorMessage.textContent = "Correo o contraseña incorrectos.";
    errorMessage.style.display = "block";
  }
});
