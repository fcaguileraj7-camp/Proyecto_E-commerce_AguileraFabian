import "./components/nav-bar.js";
import "./components/product-card.js";
import { inicializarDB, obtenerDatos } from "./04-db.js";
import { inicializarCarrito, agregarAlCarrito } from "./06-carrito.js";

document.addEventListener("DOMContentLoaded", () => {
  inicializarDB();
  cargarFiltroCategorias();
  renderizarProductos();

  document.getElementById("buscar-producto").addEventListener("input", renderizarProductos);
  document.getElementById("filtro-categoria").addEventListener("change", renderizarProductos);

  inicializarCarrito();

  document.getElementById("grid-productos").addEventListener("click", (e) => {
    if (e.target.classList.contains("btn-agregar-carrito")) {
      const id = Number(e.target.dataset.id);
      agregarAlCarrito(id);
    }
  });
});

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

function renderizarProductos() {
  const grid = document.getElementById("grid-productos");
  const textoBusqueda = document.getElementById("buscar-producto").value.toLowerCase();
  const categoriaSeleccionada = document.getElementById("filtro-categoria").value;
  const productos = obtenerDatos("productos");

  const productosFiltrados = productos.filter((prod) => {
    const coincideNombre = prod.nombre.toLowerCase().includes(textoBusqueda);
    const coincideCategoria = categoriaSeleccionada === "" || prod.categoria === categoriaSeleccionada;
    return coincideNombre && coincideCategoria;
  });

  grid.innerHTML = "";

  if (productosFiltrados.length === 0) {
    grid.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; color: #7f8c8d;">No se encontraron productos que coincidan con tu búsqueda.</p>';
    return;
  }

  productosFiltrados.forEach((prod) => {
    const tarjeta = document.createElement("product-card");
    tarjeta.setAttribute("id-prod", prod.id);
    tarjeta.setAttribute("nombre", prod.nombre);
    tarjeta.setAttribute("precio", prod.precio);
    tarjeta.setAttribute("imagen", prod.imagen);
    grid.appendChild(tarjeta);
  });
}
