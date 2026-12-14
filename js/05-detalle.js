import "./components/nav-bar.js";
import { inicializarDB, obtenerDatos } from "./04-db.js";
import { inicializarCarrito, agregarAlCarrito } from "./06-carrito.js";
import { foto, pesos, escapar } from "./ui.js";

inicializarDB();
inicializarCarrito();
const id = Number(new URLSearchParams(location.search).get("id"));
const p = obtenerDatos("productos").find(p => p.id === id);
const panel = document.querySelector("#contenedor-detalle");
if (!p) {
  panel.textContent = "Este producto ya no está disponible.";
} else {
  document.title = p.nombre + " | DRS Store";
  panel.innerHTML = `${foto(p)}<div><small>${escapar(p.categoria)} / ${escapar(p.codigo)}</small>
    <h1>${escapar(p.nombre)}</h1><p>${escapar(p.descripcion)}</p>
    <h2>${pesos(p.precio)} COP</h2><button id="btn-add-carrito">Añadir al carrito</button></div>`;
  panel.querySelector("button").onclick = () => agregarAlCarrito(id);
}
