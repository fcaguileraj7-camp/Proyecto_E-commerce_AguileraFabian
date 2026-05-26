// js/components/nav-bar.js

// 🧠 TRAINER TIP (Test Prep):
// Para crear un Web Component, debemos heredar de la clase HTMLElement.
// Esto nos da acceso a los métodos del ciclo de vida del componente en el DOM.
class NavBar extends HTMLElement {
  // connectedCallback se ejecuta en el instante en que la etiqueta <nav-bar> se inserta en el HTML.
  connectedCallback() {
    // 🧠 TRAINER TIP (Test Prep):
    // Usamos this.getAttribute() para leer propiedades personalizadas que pasaremos desde el HTML.
    // El '||' es un operador de corto circuito: si no le pasamos título, usa "Tienda de Ropa" por defecto.
    const titulo = this.getAttribute("titulo") || "Tienda de Ropa";
    const linkVolver = this.getAttribute("link-volver") || "01-index.html";

    // hasAttribute devuelve true o false. Nos sirve para saber si debemos ocultar el link de Login.
    const ocultarLogin = this.hasAttribute("ocultar-login");

    // this.innerHTML inyecta el marcado dentro de nuestra etiqueta personalizada.
    this.innerHTML = `
            <header class="header-principal">
                <h1 style="margin: 0;">
                    <a href="${linkVolver}">${titulo}</a>
                </h1>
                <nav class="nav-links">
                    ${!ocultarLogin ? '<a href="03-login.html">Admin Login</a>' : ""}
                    <a href="05-carrito.html" id="link-carrito" style="font-weight: bold;">🛒 Carrito (0)</a>
                </nav>
            </header>
        `;
  }
}

// 🧠 TRAINER TIP (Test Prep):
// customElements.define registra la nueva etiqueta en el navegador.
// Obligatoriamente debe llevar un guion medio (-) en el nombre para no chocar con futuras etiquetas HTML nativas.
customElements.define("nav-bar", NavBar);
