import { obtenerDatos, guardarDatos } from "./04-db.js";

export function inicializarCarrito() {
  if (!localStorage.getItem("carrito")) {
    localStorage.setItem("carrito", JSON.stringify([]));
  }
  actualizarContadorCarrito();
}

export function agregarAlCarrito(idProducto, cantidad = 1) {
  const productos = obtenerDatos("productos");
  const productoAñadir = productos.find((p) => p.id === idProducto);

  if (!productoAñadir) return;

  let carrito = obtenerDatos("carrito");
  const indiceExistente = carrito.findIndex((item) => item.id === idProducto);

  if (indiceExistente !== -1) {
    carrito[indiceExistente].cantidad += cantidad;
  } else {
    carrito.push({ ...productoAñadir, cantidad: cantidad });
  }

  guardarDatos("carrito", carrito);
  actualizarContadorCarrito();
  alert(`¡${productoAñadir.nombre} añadido al carrito!`);
}

export function actualizarContadorCarrito() {
  const carrito = obtenerDatos("carrito");
  const linkCarrito = document.getElementById("link-carrito");

  if (linkCarrito) {
    const totalItems = carrito.reduce(
      (acumulador, item) => acumulador + item.cantidad,
      0,
    );
    linkCarrito.textContent = `🛒 Carrito (${totalItems})`;
  }
}
