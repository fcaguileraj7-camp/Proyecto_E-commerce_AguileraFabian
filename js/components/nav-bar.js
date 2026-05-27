class NavBar extends HTMLElement {
  connectedCallback() {
    const titulo = this.getAttribute("titulo") || "Tienda de Ropa";
    const linkVolver = this.getAttribute("link-volver") || "01-index.html";
    const ocultarLogin = this.hasAttribute("ocultar-login");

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

customElements.define("nav-bar", NavBar);
