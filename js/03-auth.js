import { inicializarDB } from "./04-db.js";
inicializarDB();
// ============================================================
// 03-auth.js — Autenticación del Administrador (03-login.html)
// ============================================================
// Maneja el formulario de login. Compara las credenciales
// ingresadas contra los usuarios guardados en sessionStorage.
// Si son válidas, guarda la sesión y redirige al admin.
// ============================================================

import { obtenerDatos } from "./04-db.js";

// Selecciona los elementos del DOM que se van a manipular
const loginForm = document.getElementById("login-form");
const errorMessage = document.getElementById("error-message");

// ------------------------------------------------------------
// Evento "submit" del formulario
// Se dispara al hacer clic en el botón de tipo submit.
// e.preventDefault() evita que el formulario recargue la página
// (comportamiento por defecto del navegador con forms HTML).
// ------------------------------------------------------------
loginForm.addEventListener("submit", (e) => {
  e.preventDefault(); // Cancela el comportamiento nativo del form

  // Lee los valores actuales de los inputs en el momento del submit
  const emailInput = document.getElementById("email").value;
  const passwordInput = document.getElementById("password").value;

  // Obtiene el array de usuarios desde localStorage
  const usuarios = obtenerDatos("usuarios");

  // --- Array.find() ---
  // Recorre el array y devuelve el PRIMER elemento que cumple la condición.
  // Si ninguno cumple, devuelve undefined (falsy).
  // Aquí verifica que email Y contraseña coincidan al mismo tiempo.
  const usuarioValido = usuarios.find(
    (user) => user.email === emailInput && user.password === passwordInput,
  );

  if (usuarioValido) {
    // Guarda una marca en localStorage para indicar que hay sesión activa.
    // 02-admin.js lee esta clave al cargar para proteger la ruta.
    sessionStorage.setItem("drs.sesionActiva", "true");

    // Redirige al panel de administración
    window.location.href = "04-admin.html";
  } else {
    // Muestra el mensaje de error (estaba oculto con display:none en el CSS)
    errorMessage.textContent = "Correo o contraseña incorrectos.";
    errorMessage.style.display = "block";
  }
});

