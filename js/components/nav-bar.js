// ============================================================
// components/nav-bar.js — Web Component <nav-bar>
// ============================================================
// Un Web Component es una clase JS que extiende HTMLElement
// y se registra como una etiqueta HTML personalizada.
// Permite crear componentes reutilizables con su propio HTML.
// ============================================================

class NavBar extends HTMLElement {
  // ------------------------------------------------------------
  // connectedCallback()
  // Método del ciclo de vida de los Web Components.
  // Se ejecuta automáticamente cuando el elemento es insertado
  // en el DOM (equivalente a "montado" en frameworks modernos).
  // Aquí es donde se genera el HTML interno del componente.
  // ------------------------------------------------------------
  connectedCallback() {
    // getAttribute() lee los atributos HTML del elemento.
    // Si el atributo no existe, devuelve null → el || provee el valor por defecto.
    // Ejemplo de uso: <nav-bar titulo="DRS-STORE" link-volver="01-index.html">
    const titulo = this.getAttribute("titulo") || "Tienda de Ropa";
    const linkVolver = this.getAttribute("link-volver") || "01-index.html";

    // hasAttribute() devuelve true/false según si el atributo existe.
    // No importa el valor, solo si está presente.
    // Ejemplo: <nav-bar ocultar-login> → ocultarLogin = true
    const ocultarLogin = this.hasAttribute("ocultar-login");

    // this.innerHTML reemplaza el contenido interno del componente
    // con el HTML generado usando template literals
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
    // NOTA: el href de #link-carrito es interceptado por 06-carrito.js
    // con e.preventDefault() para abrir el modal en lugar de navegar.
  }
}

// Registra la clase como el elemento HTML <nav-bar>
// Después de esto, el navegador sabe qué clase usar cuando encuentre <nav-bar>
customElements.define("nav-bar", NavBar);
