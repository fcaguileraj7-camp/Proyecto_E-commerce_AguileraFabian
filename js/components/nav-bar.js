class NavBar extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `<header><nav>
      <a href="index.html" class="brand"><i></i>DRS<span>STORE</span></a>
      <a href="03-login.html">Admin</a>
      <button id="link-carrito">Carrito <b aria-live="polite">0</b></button>
    </nav></header>`;
  }
}
customElements.define("nav-bar", NavBar);
