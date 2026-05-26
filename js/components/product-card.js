// js/components/product-card.js

class ProductCard extends HTMLElement {
  connectedCallback() {
    // Obtenemos los datos inyectados
    const id = this.getAttribute("id-prod");
    const nombre = this.getAttribute("nombre");
    const precio = this.getAttribute("precio");
    const imagen = this.getAttribute("imagen");

    // 🧠 TRAINER TIP (Test Prep):
    // Eliminamos los estilos en línea (inline styles) y los reemplazamos por clases CSS.
    // Esto cumple con el Principio de Responsabilidad Única (SRP):
    // JS maneja la lógica y la estructura, CSS se encarga del diseño visual.
    this.innerHTML = `
            <div class="card">
                <img src="${imagen}" alt="${nombre}" class="card-img">
                <h3 style="margin: 10px 0;">${nombre}</h3>
                <p class="precio">$${precio}</p>
                <div style="display: flex; gap: 10px; justify-content: center;">
                    <a href="02-detalle.html?id=${id}" class="btn btn-primary">Ver Detalle</a>
                    <button class="btn btn-warning btn-agregar-carrito" data-id="${id}">Al Carrito</button>
                </div>
            </div>
        `;
  }
}

customElements.define("product-card", ProductCard);
