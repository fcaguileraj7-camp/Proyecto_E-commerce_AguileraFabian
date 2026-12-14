import { foto, pesos, escapar } from "../ui.js";
class ProductCard extends HTMLElement {
  connectedCallback() {
    const p = this.producto;
    this.innerHTML = `<a href="02-detalle.html?id=${p.id}">
      ${foto(p)}<small>${escapar(p.categoria)}</small>
      <h2>${escapar(p.nombre)}</h2></a>
      <div class="row"><strong>${pesos(p.precio)}</strong>
      <button class="btn-agregar-carrito" data-id="${p.id}">+ Agregar</button></div>`;
  }
}
customElements.define("product-card", ProductCard);
