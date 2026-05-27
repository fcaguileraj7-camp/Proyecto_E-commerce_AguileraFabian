import { obtenerDatos, guardarDatos } from "./04-db.js";

export function inicializarCarrito() {
  if (!localStorage.getItem("carrito")) {
    localStorage.setItem("carrito", JSON.stringify([]));
  }
  actualizarContadorCarrito();
  _registrarEventosModal();
}

export function agregarAlCarrito(idProducto, cantidad = 1) {
  const productos = obtenerDatos("productos");
  const productoAñadir = productos.find((p) => p.id === idProducto);

  if (!productoAñadir) return;

  let carrito = obtenerDatos("carrito");
  const indiceExistente = carrito.findIndex((item) => item.id === idProducto);

  if (indiceExistente !== -1) {
    carrito[indiceExistente].cantidad += cantidad;
  } else {
    carrito.push({ ...productoAñadir, cantidad: cantidad });
  }

  guardarDatos("carrito", carrito);
  actualizarContadorCarrito();
  alert(`¡${productoAñadir.nombre} añadido al carrito!`);
}

export function actualizarContadorCarrito() {
  const carrito = obtenerDatos("carrito");
  const linkCarrito = document.getElementById("link-carrito");

  if (linkCarrito) {
    const totalItems = carrito.reduce(
      (acumulador, item) => acumulador + item.cantidad,
      0
    );
    linkCarrito.textContent = `🛒 Carrito (${totalItems})`;
  }
}

export function abrirModalCarrito() {
  const modal = document.getElementById("modal-carrito");
  if (!modal) return;
  _renderizarModalCarrito();
  modal.classList.add("abierto");
}

function _cerrarModalCarrito() {
  const modal = document.getElementById("modal-carrito");
  if (modal) modal.classList.remove("abierto");
}

function _registrarEventosModal() {
  document.addEventListener("click", (e) => {
    if (e.target.id === "link-carrito") {
      e.preventDefault();
      abrirModalCarrito();
    }

    if (e.target.id === "btn-cerrar-carrito" || e.target.id === "modal-carrito") {
      _cerrarModalCarrito();
    }

    if (e.target.classList.contains("btn-eliminar-item-modal")) {
      const id = Number(e.target.dataset.id);
      let carrito = obtenerDatos("carrito");
      carrito = carrito.filter((item) => item.id !== id);
      guardarDatos("carrito", carrito);
      actualizarContadorCarrito();
      _renderizarModalCarrito();
    }
  });

  document.addEventListener("change", (e) => {
    if (e.target.classList.contains("input-cantidad-modal")) {
      const id = Number(e.target.dataset.id);
      const nuevaCantidad = Number(e.target.value);
      if (nuevaCantidad < 1) return;
      let carrito = obtenerDatos("carrito");
      carrito = carrito.map((item) =>
        item.id === id ? { ...item, cantidad: nuevaCantidad } : item
      );
      guardarDatos("carrito", carrito);
      actualizarContadorCarrito();
      _renderizarModalCarrito();
    }
  });

  document.addEventListener("submit", (e) => {
    if (e.target.id === "form-modal-compra") {
      e.preventDefault();
      _procesarCompraModal();
    }
  });
}

function _renderizarModalCarrito() {
  const cuerpo = document.getElementById("modal-carrito-body");
  if (!cuerpo) return;

  const carrito = obtenerDatos("carrito");

  if (carrito.length === 0) {
    cuerpo.innerHTML = `
      <div class="modal-carrito-empty">
        <span>🛒</span>
        <p>Tu carrito está vacío</p>
      </div>
      <div id="modal-carrito-form" style="display:none;"></div>
    `;
    return;
  }

  const total = carrito.reduce((sum, item) => sum + item.precio * item.cantidad, 0);

  const itemsHTML = carrito.map((item) => `
    <div class="modal-carrito-item">
      <img src="${item.imagen}" alt="${item.nombre}">
      <div class="modal-item-info">
        <span class="modal-item-nombre">${item.nombre}</span>
        <span class="modal-item-precio">$${item.precio}</span>
      </div>
      <input type="number" class="input-cantidad-modal" data-id="${item.id}" value="${item.cantidad}" min="1">
      <button class="btn-eliminar-item-modal" data-id="${item.id}">✕</button>
    </div>
  `).join("");

  cuerpo.innerHTML = `
    <div id="modal-carrito-items">${itemsHTML}</div>
    <div class="modal-carrito-total">
      Total: <strong>$${total}</strong>
    </div>
    <button id="btn-ir-comprar" class="btn btn-warning" style="width:100%; margin-top:12px;">Comprar</button>
    <div id="modal-carrito-form" style="display:none;">
      <hr style="border-color: var(--border); margin: 20px 0;">
      <h4 style="color: var(--silver-lt); margin-bottom: 14px;">Datos de Envío</h4>
      <form id="form-modal-compra">
        <input type="text"   id="envio-nombre"   placeholder="Nombre Completo"      required class="form-control">
        <input type="text"   id="envio-id"        placeholder="Identificación"        required class="form-control">
        <input type="email"  id="envio-email"     placeholder="Email"                 required class="form-control">
        <input type="tel"    id="envio-telefono"  placeholder="Teléfono"              required class="form-control">
        <input type="text"   id="envio-direccion" placeholder="Dirección de Entrega"  required class="form-control">
        <button type="submit" class="btn btn-warning" style="width:100%;">Finalizar Compra</button>
      </form>
    </div>
  `;

  document.getElementById("btn-ir-comprar").addEventListener("click", () => {
    document.getElementById("modal-carrito-form").style.display = "block";
    document.getElementById("btn-ir-comprar").style.display = "none";
  });
}

function _procesarCompraModal() {
  const carrito = obtenerDatos("carrito");

  if (carrito.length === 0) {
    alert("No puedes finalizar la compra con un carrito vacío.");
    return;
  }

  const cliente = {
    nombre:         document.getElementById("envio-nombre").value.trim(),
    identificacion: document.getElementById("envio-id").value.trim(),
    email:          document.getElementById("envio-email").value.trim(),
    telefono:       document.getElementById("envio-telefono").value.trim(),
    direccion:      document.getElementById("envio-direccion").value.trim(),
  };

  const totalPedido = carrito.reduce(
    (sum, item) => sum + item.precio * item.cantidad,
    0
  );

  const nuevoPedido = {
    id: Date.now(),
    fecha: new Date().toISOString(),
    cliente,
    productos: carrito,
    total: totalPedido,
  };

  const pedidos = obtenerDatos("pedidos");
  pedidos.push(nuevoPedido);
  guardarDatos("pedidos", pedidos);
  guardarDatos("carrito", []);
  actualizarContadorCarrito();

  _cerrarModalCarrito();
  alert("¡Compra realizada con éxito! Tu pedido está en camino. 🏁");
}
