// ============================================================
// 01-app.js — Lógica de la Tienda Principal (01-index.html)
// ============================================================
// Controla el catálogo de productos, los filtros de búsqueda
// y delega la lógica del carrito a 06-carrito.js.
// ============================================================

// --- Importaciones de módulos ES6 ---
// Los imports deben estar al inicio del archivo.
// Se importan solo las funciones necesarias de cada módulo (tree-shaking).
import "./components/nav-bar.js";       // Registra el Web Component <nav-bar>
import "./components/product-card.js";  // Registra el Web Component <product-card>
import { inicializarDB, obtenerDatos } from "./04-db.js";
import { inicializarCarrito, agregarAlCarrito } from "./06-carrito.js";

// ------------------------------------------------------------
// DOMContentLoaded — Punto de entrada de la aplicación
// Se ejecuta cuando el HTML está completamente cargado y
// parseado, ANTES de que carguen imágenes y estilos externos.
// Todo el código que manipula el DOM debe ir aquí o después.
// ------------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
  inicializarDB();             // Crea las colecciones en localStorage si no existen
  cargarFiltroCategorias();    // Puebla el <select> con las categorías guardadas
  renderizarProductos();       // Pinta el catálogo inicial (sin filtros activos)

  // Escucha cambios en el input de búsqueda (evento "input" = cada tecla)
  // Cada vez que el usuario escribe, re-renderiza el catálogo filtrado
  document.getElementById("buscar-producto").addEventListener("input", renderizarProductos);

  // Escucha cambios en el select de categorías (evento "change" = al seleccionar)
  document.getElementById("filtro-categoria").addEventListener("change", renderizarProductos);

  inicializarCarrito(); // Configura el carrito y registra los eventos del modal

  // --- Delegación de eventos ---
  // En lugar de poner un listener en CADA botón "Al Carrito",
  // se pone UN SOLO listener en el contenedor padre (#grid-productos).
  // Cuando se hace clic en cualquier hijo, el evento "burbujea" hasta aquí.
  // e.target es el elemento exacto donde se hizo clic.
  // VENTAJA: funciona aunque los botones se creen dinámicamente después.
  document.getElementById("grid-productos").addEventListener("click", (e) => {
    if (e.target.classList.contains("btn-agregar-carrito")) {
      // dataset.id lee el atributo data-id del botón (string)
      // Number() lo convierte a número para comparar con los IDs del localStorage
      const id = Number(e.target.dataset.id);
      agregarAlCarrito(id);
    }
  });
});

// ------------------------------------------------------------
// cargarFiltroCategorias()
// Lee las categorías del localStorage y crea un <option>
// por cada una en el <select id="filtro-categoria">.
// El primer <option> "Todas" ya está en el HTML con value="".
// ------------------------------------------------------------
function cargarFiltroCategorias() {
  const selectFiltro = document.getElementById("filtro-categoria");
  const categorias = obtenerDatos("categorias");

  // forEach itera el array y ejecuta la función por cada elemento
  categorias.forEach((cat) => {
    const option = document.createElement("option"); // Crea <option> en memoria
    option.value = cat.nombre;       // El valor que se leerá al filtrar
    option.textContent = cat.nombre; // El texto visible en el dropdown
    selectFiltro.appendChild(option); // Lo inserta al final del <select>
  });
}

// ------------------------------------------------------------
// renderizarProductos()
// Función central del catálogo. Se llama al inicio y cada vez
// que cambia el input de búsqueda o el select de categorías.
// Lee los filtros activos → filtra el array → pinta las cards.
// ------------------------------------------------------------
function renderizarProductos() {
  const grid = document.getElementById("grid-productos");

  // .value.toLowerCase() normaliza el texto para búsqueda sin importar mayúsculas
  const textoBusqueda = document.getElementById("buscar-producto").value.toLowerCase();
  const categoriaSeleccionada = document.getElementById("filtro-categoria").value;
  const productos = obtenerDatos("productos");

  // --- Array.filter() ---
  // Crea un NUEVO array con solo los elementos que pasan la condición.
  // El original (productos) no se modifica.
  const productosFiltrados = productos.filter((prod) => {
    // .includes() verifica si el string contiene el texto buscado
    const coincideNombre = [prod.nombre, prod.categoria, prod.codigo].join(" ").toLowerCase().includes(textoBusqueda.trim());

    // Si categoriaSeleccionada es "" (opción "Todas"), coincideCategoria siempre es true
    const coincideCategoria = categoriaSeleccionada === "" || prod.categoria === categoriaSeleccionada;

    // Ambas condiciones deben cumplirse (AND lógico con &&)
    return coincideNombre && coincideCategoria;
  });

  // Limpia el grid antes de re-pintarlo para evitar duplicados
  grid.innerHTML = "";
  document.querySelector("#count").textContent = productosFiltrados.length === 1 ? "1 artículo" : productosFiltrados.length + " artículos";

  // Muestra mensaje si no hay resultados
  if (productosFiltrados.length === 0) {
    grid.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; color: #7f8c8d;">No se encontraron productos que coincidan con tu búsqueda.</p>';
    return; // Sale de la función, no ejecuta el forEach
  }

  // --- Creación dinámica de Web Components ---
  // Por cada producto filtrado, crea un <product-card> y le pasa
  // los datos mediante la propiedad producto. El componente se encarga del HTML interno.
  productosFiltrados.forEach((prod) => {
    const tarjeta = document.createElement("product-card");
    tarjeta.producto = prod;
    grid.appendChild(tarjeta); // Inserta la tarjeta en el DOM
  });
}
