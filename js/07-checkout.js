import './components/nav-bar.js';
import { obtenerDatos, guardarDatos } from "./04-db.js";
import { actualizarContadorCarrito, inicializarCarrito } from "./06-carrito.js";

document.addEventListener("DOMContentLoaded", () => {
  inicializarCarrito();
  renderizarTablaCarrito();

  document
    .getElementById("form-finalizar-compra")
    .addEventListener("submit", procesarCompra);
});

function renderizarTablaCarrito() {
  const tbody = document.getElementById("tabla-carrito-items");
  const totalGeneralSpan = document.getElementById("cart-total-general");
  const carrito = obtenerDatos("carrito");
  const emptyState = document.getElementById("cart-empty-state");

  tbody.innerHTML = "";
  let totalGeneral = 0;

  if (carrito.length === 0) {
    if (emptyState) emptyState.classList.add("visible");
    totalGeneralSpan.textContent = "0";
    return;
  }

  if (emptyState) emptyState.classList.remove("visible");

  carrito.forEach((item) => {
    const subtotal = item.precio * item.cantidad;
    totalGeneral += subtotal;

    const tr = document.createElement("tr");
    tr.innerHTML = `
            <td>
                <div style="display: flex; align-items: center; gap: 10px;">
                    <img src="${item.imagen}" width="40" style="border-radius:3px;">
                    <span>${item.nombre}</span>
                </div>
            </td>
            <td>$${item.precio}</td>
            <td>
                <input type="number" class="input-cambiar-cantidad" data-id="${item.id}" value="${item.cantidad}" min="1" style="width: 50px; text-align: center;">
            </td>
            <td>$${subtotal}</td>
            <td>
                <button class="btn-eliminar-item" data-id="${item.id}" style="background:#e74c3c; color:white; border:none; padding: 5px 10px; cursor:pointer; border-radius:3px;">Eliminar</button>
            </td>
        `;
    tbody.appendChild(tr);
  });

  totalGeneralSpan.textContent = totalGeneral;
  activarEventosTabla();
}

function activarEventosTabla() {
  document.querySelectorAll(".input-cambiar-cantidad").forEach((input) => {
    input.addEventListener("change", (e) => {
      const id = Number(e.target.dataset.id);
      const nuevaCantidad = Number(e.target.value);

      if (nuevaCantidad < 1) return;

      let carrito = obtenerDatos("carrito");
      carrito = carrito.map((item) =>
        item.id === id ? { ...item, cantidad: nuevaCantidad } : item,
      );

      guardarDatos("carrito", carrito);
      renderizarTablaCarrito();
      actualizarContadorCarrito();
    });
  });

  document.querySelectorAll(".btn-eliminar-item").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const id = Number(e.target.dataset.id);
      let carrito = obtenerDatos("carrito");
      carrito = carrito.filter((item) => item.id !== id);
      guardarDatos("carrito", carrito);
      renderizarTablaCarrito();
      actualizarContadorCarrito();
    });
  });
}

function procesarCompra(e) {
  e.preventDefault();

  const carrito = obtenerDatos("carrito");

  if (carrito.length === 0) {
    alert("No puedes finalizar la compra con un carrito vacío.");
    return;
  }

  const cliente = {
    nombre: document.getElementById("envio-nombre").value.trim(),
    identificacion: document.getElementById("envio-id").value.trim(),
    email: document.getElementById("envio-email").value.trim(),
    telefono: document.getElementById("envio-telefono").value.trim(),
    direccion: document.getElementById("envio-direccion").value.trim(),
  };

  const totalPedido = carrito.reduce(
    (sum, item) => sum + item.precio * item.cantidad,
    0,
  );

  const nuevoPedido = {
    id: Date.now(),
    fecha: new Date().toISOString(),
    cliente: cliente,
    productos: carrito,
    total: totalPedido,
  };

  const pedidos = obtenerDatos("pedidos");
  pedidos.push(nuevoPedido);
  guardarDatos("pedidos", pedidos);
  guardarDatos("carrito", []);

  alert("¡Compra realizada con éxito! Su pedido está en camino.");
  window.location.href = "01-index.html";
}
