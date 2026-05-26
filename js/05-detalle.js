// js/05-detalle.js
// Importamos el Web Component
import './components/nav-bar.js';
import { obtenerDatos } from "./04-db.js";
import {inicializarCarrito, agregarAlCarrito, actualizarContadorCarrito} from "./06-carrito.js";

document.addEventListener("DOMContentLoaded", () => {
  inicializarCarrito();
  cargarDetalleProducto();
});

function cargarDetalleProducto() {
  // 1. Leer el ID de la URL
  const parametrosURL = new URLSearchParams(window.location.search);
  const idProducto = Number(parametrosURL.get("id")); // Convertimos a número porque Date.now() es numérico

  // Si alguien entra a la página sin un ID, lo devolvemos al inicio
  if (!idProducto) {
    window.location.href = "01-index.html";
    return;
  }

  // 2. Buscar el producto en la base de datos
  const productos = obtenerDatos("productos");
  const productoEncontrado = productos.find((prod) => prod.id === idProducto);

  const contenedor = document.getElementById("contenedor-detalle");

  // 3. Pintar el producto (o mostrar error si no existe)
  if (productoEncontrado) {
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

    // Aquí la lógica del carrito para el botón de esta página
    document.getElementById("btn-add-carrito").addEventListener("click", () => {
      agregarAlCarrito(productoEncontrado.id);
    });
  } else {
    contenedor.innerHTML = `
            <div style="text-align: center;">
                <h2>El producto que buscas no existe o fue eliminado.</h2>
                <a href="01-index.html" style="color: #3498db;">Volver a la tienda</a>
            </div>
        `;
  }
}
