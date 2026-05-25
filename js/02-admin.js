// js/02-admin.js

// --- 1. PROTECCIÓN DE RUTA (Guard) ---
const sesionActiva = localStorage.getItem("sesionActiva");

// Si no hay sesión activa, redirigimos inmediatamente al login
if (!sesionActiva) {
  window.location.href = "03-login.html";
}

// --- 2. CERRAR SESIÓN ---
const btnLogout = document.getElementById("btn-logout");

btnLogout.addEventListener("click", () => {
  // Eliminamos la bandera de sesión del localStorage
  localStorage.removeItem("sesionActiva");

  // Redirigimos al login
  window.location.href = "03-login.html";
});

// js/02-admin.js (Continuación)

// Importamos obtenerDatos y guardarDatos (asegúrate de que estén en la parte superior del archivo)
import { obtenerDatos, guardarDatos } from './04-db.js';

// --- 3. NAVEGACIÓN DEL DASHBOARD ---
const adminContent = document.getElementById('admin-content');
const tabCategorias = document.getElementById('tab-categorias');

// Escuchamos el clic en el botón de Categorías
tabCategorias.addEventListener('click', () => {
    renderModuloCategorias();
});

// Función para pintar la vista de Categorías
function renderModuloCategorias() {
    // Inyectamos el HTML dinámicamente usando Template Literals (las comillas invertidas ` `)
    adminContent.innerHTML = `
        <div class="modulo-header">
            <h2>Gestión de Categorías</h2>
            <button id="btn-agregar-categoria">Agregar Categoría</button>
        </div>
        
        <table border="1" style="width: 100%; margin-top: 20px; text-align: left;">
            <thead>
                <tr>
                    <th>Nombre</th>
                    <th>Descripción</th>
                    <th>Acciones</th>
                </tr>
            </thead>
            <tbody id="lista-categorias">
                </tbody>
        </table>

        <div id="modal-categoria" style="display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); justify-content: center; align-items: center;">
            <div style="background: white; padding: 30px; border-radius: 8px; width: 300px;">
                <h3 id="modal-titulo">Nueva Categoría</h3>
                <form id="form-categoria">
                    <div style="margin-bottom: 15px;">
                        <label for="cat-nombre">Nombre:</label><br>
                        <input type="text" id="cat-nombre" required style="width: 100%;">
                    </div>
                    <div style="margin-bottom: 15px;">
                        <label for="cat-descripcion">Descripción:</label><br>
                        <input type="text" id="cat-descripcion" required style="width: 100%;">
                    </div>
                    <button type="submit">Guardar</button>
                    <button type="button" id="btn-cerrar-modal">Cancelar</button>
                </form>
            </div>
        </div>
    `;

    // Una vez el HTML existe en el DOM, activamos la lógica del Modal
    activarLogicaCategorias();
}

// Función para darle vida a los botones del módulo de categorías
function activarLogicaCategorias() {
    const btnAgregar = document.getElementById('btn-agregar-categoria');
    const modal = document.getElementById('modal-categoria');
    const btnCerrarModal = document.getElementById('btn-cerrar-modal');

    // Mostrar el modal
    btnAgregar.addEventListener('click', () => {
        modal.style.display = 'flex'; // Usamos flex para centrarlo
    });

    // Ocultar el modal
    btnCerrarModal.addEventListener('click', () => {
        modal.style.display = 'none';
        document.getElementById('form-categoria').reset(); // Limpiamos el formulario
    });
}