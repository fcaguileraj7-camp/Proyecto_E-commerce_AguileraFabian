// ============================================================
// components/product-card.js — Web Component <product-card>
// ============================================================
// Genera la tarjeta visual de cada producto en el catálogo.
// Recibe los datos del producto como atributos HTML y construye
// el HTML de la card internamente.
// ============================================================

class ProductCard extends HTMLElement {
  // connectedCallback se ejecuta cuando el componente entra al DOM
  connectedCallback() {
    // Lee los cuatro atributos que 01-app.js le pasa al crear la tarjeta:
    // tarjeta.setAttribute("id-prod", prod.id)  → this.getAttribute("id-prod")
    // tarjeta.setAttribute("nombre", prod.nombre) → this.getAttribute("nombre")
    const id = this.getAttribute("id-prod");
    const nombre = this.getAttribute("nombre");
    const precio = this.getAttribute("precio");
    const imagen = this.getAttribute("imagen");

    this.innerHTML = `
            <div class="card">
                <img src="${imagen}" alt="${nombre}" class="card-img">
                <h3 style="margin: 10px 0;">${nombre}</h3>
                <p class="precio">$${precio}</p>
                <div style="display: flex; gap: 10px; justify-content: center;">
                    <!-- Enlace al detalle: pasa el id como query string en la URL -->
                    <a href="02-detalle.html?id=${id}" class="btn btn-primary">Ver Detalle</a>

                    <!-- data-id="${id}" es leído por la delegación de eventos en 01-app.js -->
                    <!-- e.target.dataset.id → lee este atributo cuando se hace clic -->
                    <button class="btn btn-warning btn-agregar-carrito" data-id="${id}">Al Carrito</button>
                </div>
            </div>
        `;
  }
}

// Registra el componente como la etiqueta <product-card>
customElements.define("product-card", ProductCard);
