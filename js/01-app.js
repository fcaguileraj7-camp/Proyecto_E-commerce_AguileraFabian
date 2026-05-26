// js/01-app.js
// 🧠 TRAINER TIP (Test Prep): 
// Los Web Components DEBEN importarse en el script principal de la página 
// para que el navegador sepa qué hacer cuando lea la etiqueta <nav-bar> en el HTML.
import "./components/nav-bar.js";
import "./components/product-card.js";
import { inicializarDB, obtenerDatos } from "./04-db.js";
import "./components/product-card.js";
import {inicializarCarrito, agregarAlCarrito, actualizarContadorCarrito } from "./06-carrito.js";

document.addEventListener("DOMContentLoaded", () => {
  // 1. Inicializamos la base de datos (por si es la primera vez)
  inicializarDB();

  // 2. Cargamos las categorías en el menú desplegable
  cargarFiltroCategorias();

  // 3. Pintamos los productos en pantalla
  renderizarProductos();

  // 4. Activamos los eventos de los filtros (Eventos en tiempo real)
  document
    .getElementById("buscar-producto")
    .addEventListener("input", renderizarProductos);
  document
    .getElementById("filtro-categoria")
    .addEventListener("change", renderizarProductos);
  
  // 5. Inicializamos el carrito (si no existe) y actualizamos el contador del carrito en el header.
  inicializarCarrito(); // Arrancamos el carrito

  // Delegación de eventos para agregar al carrito desde el grid
  document.getElementById("grid-productos").addEventListener("click", (e) => {
    // Verificamos si lo que se clickeó tiene la clase del botón
    if (e.target.classList.contains("btn-agregar-carrito")) {
      const id = Number(e.target.dataset.id);
      agregarAlCarrito(id);
    }
  });
});

// Inyecta las categorías en el <select>
function cargarFiltroCategorias() {
  const selectFiltro = document.getElementById("filtro-categoria");
  const categorias = obtenerDatos("categorias");

  categorias.forEach((cat) => {
    const option = document.createElement("option");
    option.value = cat.nombre;
    option.textContent = cat.nombre;
    selectFiltro.appendChild(option);
  });
}

// Pinta los productos aplicando los filtros seleccionados
function renderizarProductos() {
  const grid = document.getElementById("grid-productos");
  const textoBusqueda = document
    .getElementById("buscar-producto")
    .value.toLowerCase();
  const categoriaSeleccionada =
    document.getElementById("filtro-categoria").value;

  const productos = obtenerDatos("productos");

  // Aplicar doble filtro: Por nombre y por categoría (Carpeta 03-ciclos)
  const productosFiltrados = productos.filter((prod) => {
    const coincideNombre = prod.nombre.toLowerCase().includes(textoBusqueda);
    const coincideCategoria =
      categoriaSeleccionada === "" || prod.categoria === categoriaSeleccionada;

    return coincideNombre && coincideCategoria;
  });

  // Limpiamos el contenedor antes de pintar
  grid.innerHTML = "";

  if (productosFiltrados.length === 0) {
    grid.innerHTML =
      '<p style="grid-column: 1 / -1; text-align: center; color: #7f8c8d;">No se encontraron productos que coincidan con tu búsqueda.</p>';
    return;
  }

  // Por cada producto, creamos nuestro Web Component y le pasamos los datos
  productosFiltrados.forEach((prod) => {
    const tarjeta = document.createElement("product-card");
    tarjeta.setAttribute("id-prod", prod.id);
    tarjeta.setAttribute("nombre", prod.nombre);
    tarjeta.setAttribute("precio", prod.precio);
    tarjeta.setAttribute("imagen", prod.imagen);

    grid.appendChild(tarjeta);
  });
}
