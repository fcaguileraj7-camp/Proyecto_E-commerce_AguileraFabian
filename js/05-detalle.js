// ============================================================
// 05-detalle.js — Página de Detalle del Producto (02-detalle.html)
// ============================================================
// Lee el ID del producto desde la URL (?id=XXXX),
// busca el producto en localStorage y renderiza su información.
// Si el ID no existe o el producto no se encuentra, redirige al inicio.
// ============================================================

import './components/nav-bar.js';
import { obtenerDatos } from "./04-db.js";
import { inicializarCarrito, agregarAlCarrito } from "./06-carrito.js";

document.addEventListener("DOMContentLoaded", () => {
  inicializarCarrito(); // Inicializa el carrito y el modal (igual que en 01-app.js)
  cargarDetalleProducto();
});

// ------------------------------------------------------------
// cargarDetalleProducto()
// Flujo:
// 1. Lee el parámetro "id" de la URL con URLSearchParams
// 2. Busca el producto en localStorage con .find()
// 3. Si existe → renderiza el HTML del detalle
// 4. Si no existe → muestra mensaje de error
// ------------------------------------------------------------
function cargarDetalleProducto() {
  // --- URLSearchParams ---
  // window.location.search devuelve la parte de la URL después de "?"
  // Ejemplo: si la URL es "02-detalle.html?id=1700000000010"
  // window.location.search → "?id=1700000000010"
  // parametrosURL.get("id") → "1700000000010" (string)
  const parametrosURL = new URLSearchParams(window.location.search);
  const idProducto = Number(parametrosURL.get("id")); // Convierte a número

  // Si no hay parámetro "id" en la URL, Number(null) = 0 → falsy → redirige
  if (!idProducto) {
    window.location.href = "01-index.html";
    return;
  }

  const productos = obtenerDatos("productos");

  // --- Array.find() ---
  // Devuelve el primer producto cuyo id coincida con el de la URL.
  // Si no existe ninguno, devuelve undefined.
  const productoEncontrado = productos.find((prod) => prod.id === idProducto);
  const contenedor = document.getElementById("contenedor-detalle");

  if (productoEncontrado) {
    // Inyecta el HTML completo del detalle usando template literals (backticks)
    // Los template literals permiten incrustar variables con ${variable}
    contenedor.innerHTML = `
            <div style="display: flex; gap: 40px; flex-wrap: wrap;">
                <div style="flex: 1; min-width: 300px;">
                    <img src="${productoEncontrado.imagen}" alt="${productoEncontrado.nombre}" style="width: 100%; border-radius: 10px; box-shadow: 0 4px 10px rgba(0,0,0,0.1);">
                </div>
                <div style="flex: 1; min-width: 300px; display: flex; flex-direction: column; justify-content: center;">
                    <span style="background: #e74c3c; color: white; padding: 5px 10px; border-radius: 5px; align-self: flex-start; font-size: 0.9rem;">${productoEncontrado.categoria}</span>
                    <h1 style="margin: 15px 0;">${productoEncontrado.nombre}</h1>
                    <p style="color: #7f8c8d; font-size: 1.1rem; margin-bottom: 20px;">Código: ${productoEncontrado.codigo}</p>
                    <h2 style="color: #2ecc71; font-size: 2.5rem; margin-bottom: 20px;">$${productoEncontrado.precio}</h2>
                    <p style="font-size: 1.2rem; line-height: 1.6; margin-bottom: 30px;">${productoEncontrado.descripcion}</p>
                    
                    <button id="btn-add-carrito" data-id="${productoEncontrado.id}" style="padding: 15px; background: #f39c12; color: white; border: none; border-radius: 5px; font-size: 1.2rem; cursor: pointer; font-weight: bold;">
                        Añadir al Carrito 🛒
                    </button>
                </div>
            </div>
        `;

    // El botón se crea dinámicamente arriba, por eso el listener se registra DESPUÉS
    // de inyectar el innerHTML. Si se registrara antes, el elemento no existiría.
    document.getElementById("btn-add-carrito").addEventListener("click", () => {
      agregarAlCarrito(productoEncontrado.id);
    });
  } else {
    // Producto no encontrado: muestra mensaje y enlace de regreso
    contenedor.innerHTML = `
            <div style="text-align: center;">
                <h2>El producto que buscas no existe o fue eliminado.</h2>
                <a href="01-index.html" style="color: #3498db;">Volver a la tienda</a>
            </div>
        `;
  }
}
