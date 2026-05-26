// js/06-carrito.js

import { obtenerDatos, guardarDatos } from "./04-db.js";

// Función para inicializar el carrito vacío si no existe
export function inicializarCarrito() {
  if (!localStorage.getItem("carrito")) {
    localStorage.setItem("carrito", JSON.stringify([]));
  }
  actualizarContadorCarrito();
}

// Función para añadir un producto al carrito
export function agregarAlCarrito(idProducto, cantidad = 1) {
  // 1. Traemos los productos de la DB para saber el precio, nombre, etc.
  const productos = obtenerDatos("productos");
  const productoAñadir = productos.find((p) => p.id === idProducto);

  if (!productoAñadir) return;

  // 2. Traemos el carrito actual
  let carrito = obtenerDatos("carrito");

  // 3. Verificamos si el producto ya está en el carrito
  const indiceExistente = carrito.findIndex((item) => item.id === idProducto);

  if (indiceExistente !== -1) {
    // Si ya existe, solo aumentamos la cantidad
    carrito[indiceExistente].cantidad += cantidad;
  } else {
    // Si no existe, lo agregamos con su cantidad
    // Usamos el operador Spread (...) para copiar las propiedades del producto
    carrito.push({ ...productoAñadir, cantidad: cantidad });
  }

  // 4. Guardamos en localStorage y actualizamos el número de arriba
  guardarDatos("carrito", carrito);
  actualizarContadorCarrito();

  alert(`¡${productoAñadir.nombre} añadido al carrito!`);
}

// Función para actualizar el número (0) en el Header
export function actualizarContadorCarrito() {
  const carrito = obtenerDatos("carrito");
  const linkCarrito = document.getElementById("link-carrito");

  if (linkCarrito) {
    // Sumamos las cantidades de todos los productos usando reduce()
    const totalItems = carrito.reduce(
      (acumulador, item) => acumulador + item.cantidad,
      0,
    );
    linkCarrito.textContent = `🛒 Carrito (${totalItems})`;
  }
}
