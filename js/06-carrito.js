import { obtenerDatos, guardarDatos } from "./04-db.js";
import { foto, pesos, escapar } from "./ui.js";

const dialog = document.createElement("dialog");
dialog.id = "modal-carrito";
dialog.setAttribute("aria-labelledby", "titulo");
let items = [];
const total = () => items.reduce((sum,p) => sum + p.precio * p.cantidad, 0);

function cargar() {
  const productos = obtenerDatos("productos");
  items = obtenerDatos("carrito").flatMap(item => {
    const p = productos.find(p => p.id === item.id);
    return p ? [{...p, cantidad: Math.max(1,Number(item.cantidad)||1)}] : [];
  });
  actualizar();
}
function actualizar() {
  guardarDatos("carrito", items);
  document.querySelector("#link-carrito b").textContent = items.reduce((sum,p)=>sum+p.cantidad,0);
}
export function agregarAlCarrito(id) {
  cargar();
  const producto = obtenerDatos("productos").find(p=>p.id === id);
  if(!producto) return mostrar("Producto no disponible", '<a href="index.html">Actualizar catálogo</a>');
  const item = items.find(p=>p.id === id);
  if(item) item.cantidad++;
  else items.push({...producto, cantidad:1});
  actualizar();
  carrito();
}
function mostrar(titulo, contenido) {
  dialog.innerHTML = `<div class="row"><h2 id="titulo">${titulo}</h2>
    <button data-action="cerrar" aria-label="Cerrar">×</button></div>${contenido}`;
  if(!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  dialog.querySelector("button").focus();
}
function carrito() {
  const filas = items.map((p,i)=>`<article>
    ${foto(p)}<div>${escapar(p.nombre)}<small>${pesos(p.precio)} por unidad</small><div class="qty">
    <button aria-label="Restar" data-index="${i}" data-action="menos">−</button>
    ${p.cantidad}<button aria-label="Sumar" data-index="${i}" data-action="mas">+</button>
    <button data-index="${i}" data-action="quitar">Quitar</button></div></div>
    <strong>${pesos(p.precio*p.cantidad)}</strong></article>`).join("");
  mostrar("Tu carrito", (items.length ? filas+`<p class="row">Total <strong>${pesos(total())} COP</strong></p>
    <button class="wide" data-action="comprar">Continuar con el pedido</button>` :
    "<p>Tu carrito está vacío.</p>")+'<button class="back" data-action="cerrar">Seguir comprando</button>');
}
function checkout() {
  mostrar("Datos de envío", `<p>Simulación local. Usa datos ficticios. No habrá pagos ni envíos.</p>
    <form autocomplete="off">
      <label>Nombre completo<input name="nombre" required maxlength="80" pattern=".*\\S.*"></label>
      <label>Identificación<input name="identificacion" inputmode="numeric" pattern="[0-9]{4,15}" required></label>
      <label>Correo electrónico<input name="email" type="email" required maxlength="120"></label>
      <label>Teléfono<input name="telefono" inputmode="tel" pattern="[0-9]{7,15}" required></label>
      <label>Dirección y ciudad<input name="direccion" required maxlength="160" pattern=".*\\S.*"></label>
      <button class="wide">Confirmar pedido · ${pesos(total())}</button>
    </form><button class="back" data-action="volver">Volver al carrito</button>`);
  dialog.querySelector("form").onsubmit = e => {
    e.preventDefault();
    const previo = JSON.stringify(items);
    cargar();
    if(!items.length || previo !== JSON.stringify(items)) {
      carrito();
      dialog.querySelector("h2").textContent = "Revisa los cambios en tu carrito";
      return;
    }
    const cliente = Object.fromEntries(new FormData(e.currentTarget));
    const pedido = {id: Date.now(), fecha:new Date().toISOString(), status:"pendiente",
      cliente, productos:items, total:total()};
    guardarDatos("pedidos",[...obtenerDatos("pedidos"), pedido]);
    items = [];
    actualizar();
    mostrar("Pedido registrado", `<p>Pedido #${pedido.id} · ${pesos(pedido.total)} COP</p>
      <p>Simulación completada en este navegador. No se realizó ningún cobro.</p>
      <button data-action="cerrar">Listo</button>`);
  };
}
export function inicializarCarrito() {
  document.body.append(dialog);
  cargar();
  window.addEventListener("pageshow", cargar);
  document.querySelector("#link-carrito").onclick = () => { cargar(); carrito(); };
  dialog.onclick = e => {
    const {action, index} = e.target.dataset;
    if(action === "cerrar") return dialog.close();
    if(action === "comprar") return checkout();
    if(action === "volver") return carrito();
    if(index === undefined) return;
    items[index].cantidad += action === "mas" ? 1 : -1;
    if(action === "quitar" || !items[index].cantidad) items.splice(index,1);
    actualizar();
    const scroll = dialog.scrollTop;
    carrito();
    dialog.querySelector(`[data-index="${index}"][data-action="${action}"]`)?.focus();
    dialog.scrollTop = scroll;
  };
}
