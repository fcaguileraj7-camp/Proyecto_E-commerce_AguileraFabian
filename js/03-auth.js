// js/03-auth.js

// Importamos nuestra función para leer datos
import { obtenerDatos } from "./04-db.js";

// Seleccionamos los elementos del DOM (Carpeta 10-DOM)
const loginForm = document.getElementById("login-form");
const errorMessage = document.getElementById("error-message");

// Escuchamos el evento de envío del formulario (Carpeta 13-Eventos)
loginForm.addEventListener("submit", (e) => {
  // PREGUNTA DE EXAMEN FIJA: e.preventDefault() evita que la página se recargue sola al enviar el formulario
  e.preventDefault();

  // Capturamos los valores de los inputs
  const emailInput = document.getElementById("email").value;
  const passwordInput = document.getElementById("password").value;

  // Traemos los usuarios de nuestra base de datos
  const usuarios = obtenerDatos("usuarios");

  // Buscamos si hay un usuario que coincida con el email y la contraseña
  const usuarioValido = usuarios.find(
    (user) => user.email === emailInput && user.password === passwordInput,
  );

  if (usuarioValido) {
    // Si es válido, guardamos una "sesión" en localStorage para saber que el admin está adentro
    localStorage.setItem("sesionActiva", "true");

    // Redirigimos al dashboard del administrador
    window.location.href = "04-admin.html";
  } else {
    // Si las credenciales no coinciden, mostramos el error
    errorMessage.textContent = "Correo o contraseña incorrectos.";
    errorMessage.style.display = "block";
  }
});
