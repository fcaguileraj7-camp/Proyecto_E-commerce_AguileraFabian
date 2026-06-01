// ============================================================
// 06-carrito.js — Módulo del Carrito y Modal de Compra
// ============================================================
// Módulo COMPARTIDO: lo importan tanto 01-app.js como 05-detalle.js.
// Gestiona toda la lógica del carrito: agregar, eliminar, cambiar
// cantidades, renderizar el modal y procesar la compra final.
//
// Convención de nombres:
//   Funciones con _ al inicio (_cerrarModal) → privadas, solo se
//   usan dentro de este módulo, no se exportan.
//   Funciones sin _ → públicas, se exportan y usan desde afuera.
// ============================================================

import { obtenerDatos, guardarDatos } from "./04-db.js";

// ------------------------------------------------------------
// inicializarCarrito() — EXPORTADA
// Punto de entrada del módulo. Se llama en DOMContentLoaded.
// 1. Crea la colección "carrito" en localStorage si no existe.
// 2. Actualiza el contador en la navbar.
// 3. Registra TODOS los eventos del modal (un solo registro).
// ------------------------------------------------------------
export function inicializarCarrito() {
  if (!localStorage.getItem("carrito")) {
    localStorage.setItem("carrito", JSON.stringify([]));
  }
  actualizarContadorCarrito();
  _registrarEventosModal(); // Registra los listeners una sola vez
}

// ------------------------------------------------------------
// agregarAlCarrito(idProducto, cantidad) — EXPORTADA
// Agrega un producto al carrito o incrementa su cantidad si ya existe.
// Parámetro cantidad tiene valor por defecto = 1 (ES6 default params).
// ------------------------------------------------------------
export function agregarAlCarrito(idProducto, cantidad = 1) {
  const productos = obtenerDatos("productos");

  // Busca el producto en el catálogo para obtener todos sus datos
  const productoAñadir = productos.find((p) => p.id === idProducto);

  // Guardia: si el producto no existe en el catálogo, no hace nada
  if (!productoAñadir) return;

  let carrito = obtenerDatos("carrito");

  // --- Array.findIndex() ---
  // Como .find() pero devuelve el ÍNDICE (posición) en lugar del elemento.
  // Devuelve -1 si no encuentra ninguno.
  // Se usa para saber si el producto YA está en el carrito.
  const indiceExistente = carrito.findIndex((item) => item.id === idProducto);

  if (indiceExistente !== -1) {
    // El producto ya está en el carrito → solo incrementa la cantidad
    carrito[indiceExistente].cantidad += cantidad;
  } else {
    // El producto es nuevo en el carrito → lo agrega
    // Spread operator {...productoAñadir} copia todas las propiedades del producto
    // y le agrega la propiedad "cantidad" al mismo objeto
    carrito.push({ ...productoAñadir, cantidad: cantidad });
  }

  guardarDatos("carrito", carrito);
  actualizarContadorCarrito();
  alert(`¡${productoAñadir.nombre} añadido al carrito!`);
}

// ------------------------------------------------------------
// actualizarContadorCarrito() — EXPORTADA
// Suma todas las cantidades del carrito y actualiza el texto
// del enlace #link-carrito en la navbar.
// ------------------------------------------------------------
export function actualizarContadorCarrito() {
  const carrito = obtenerDatos("carrito");
  const linkCarrito = document.getElementById("link-carrito");

  if (linkCarrito) {
    // --- Array.reduce() ---
    // Recorre el array acumulando un valor.
    // Sintaxis: .reduce((acumulador, elementoActual) => nuevoAcumulador, valorInicial)
    // Aquí suma todas las cantidades. Valor inicial = 0.
    const totalItems = carrito.reduce(
      (acumulador, item) => acumulador + item.cantidad,
      0
    );
    linkCarrito.textContent = `🛒 Carrito (${totalItems})`;
  }
}

// ------------------------------------------------------------
// abrirModalCarrito() — EXPORTADA
// Renderiza el contenido del modal y lo hace visible
// agregando la clase CSS "abierto".
// ------------------------------------------------------------
export function abrirModalCarrito() {
  const modal = document.getElementById("modal-carrito");
  if (!modal) return;
  _renderizarModalCarrito();
  modal.classList.add("abierto"); // El CSS de .abierto lo hace visible
}

// ------------------------------------------------------------
// _cerrarModalCarrito() — PRIVADA
// Oculta el modal removiendo la clase "abierto".
// ------------------------------------------------------------
function _cerrarModalCarrito() {
  const modal = document.getElementById("modal-carrito");
  if (modal) modal.classList.remove("abierto");
}

// ------------------------------------------------------------
// _registrarEventosModal() — PRIVADA
// Registra los listeners del modal usando DELEGACIÓN DE EVENTOS.
// Se registran en "document" para capturar eventos de elementos
// que aún no existen en el DOM (se crean dinámicamente).
// Se llama UNA SOLA VEZ desde inicializarCarrito().
// ------------------------------------------------------------
function _registrarEventosModal() {
  // --- Listener de clicks ---
  // Un solo listener maneja múltiples acciones según el elemento clickeado
  document.addEventListener("click", (e) => {
    // Abrir modal al hacer clic en el enlace del carrito en la navbar
    if (e.target.id === "link-carrito") {
      e.preventDefault(); // Evita que el <a> navegue a su href
      abrirModalCarrito();
    }

    // Cerrar modal al hacer clic en el botón X o en el fondo oscuro
    if (e.target.id === "btn-cerrar-carrito" || e.target.id === "modal-carrito") {
      _cerrarModalCarrito();
    }

    // Eliminar un item del carrito al hacer clic en su botón ✕
    if (e.target.classList.contains("btn-eliminar-item-modal")) {
      const id = Number(e.target.dataset.id);
      let carrito = obtenerDatos("carrito");

      // Array.filter() crea un nuevo array SIN el item eliminado
      // (el original no se modifica, se reemplaza completamente)
      carrito = carrito.filter((item) => item.id !== id);
      guardarDatos("carrito", carrito);
      actualizarContadorCarrito();
      _renderizarModalCarrito(); // Re-renderiza para reflejar el cambio
    }
  });

  // --- Listener de cambios en inputs ---
  // Se dispara cuando el usuario cambia el valor de un input y pierde el foco
  document.addEventListener("change", (e) => {
    if (e.target.classList.contains("input-cantidad-modal")) {
      const id = Number(e.target.dataset.id);
      const nuevaCantidad = Number(e.target.value);
      if (nuevaCantidad < 1) return; // Validación: no permite cantidades menores a 1

      let carrito = obtenerDatos("carrito");

      // --- Array.map() ---
      // Crea un NUEVO array transformando cada elemento.
      // Si el id coincide → devuelve el item con la cantidad actualizada (spread + override)
      // Si no coincide → devuelve el item sin cambios
      carrito = carrito.map((item) =>
        item.id === id ? { ...item, cantidad: nuevaCantidad } : item
      );
      guardarDatos("carrito", carrito);
      actualizarContadorCarrito();
      _renderizarModalCarrito();
    }
  });

  // --- Listener de submit del formulario de compra ---
  document.addEventListener("submit", (e) => {
    if (e.target.id === "form-modal-compra") {
      e.preventDefault(); // Evita recarga de página
      _procesarCompraModal();
    }
  });
}

// ------------------------------------------------------------
// _renderizarModalCarrito() — PRIVADA
// Genera y pinta el HTML del contenido del modal.
// Dos estados posibles: carrito vacío o carrito con productos.
// ------------------------------------------------------------
function _renderizarModalCarrito() {
  const cuerpo = document.getElementById("modal-carrito-body");
  if (!cuerpo) return;

  const carrito = obtenerDatos("carrito");

  // Estado vacío: muestra ícono y mensaje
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

  // Calcula el total sumando precio * cantidad de cada item
  const total = carrito.reduce((sum, item) => sum + item.precio * item.cantidad, 0);

  // --- Array.map() + .join("") ---
  // .map() transforma cada item del carrito en un string HTML
  // .join("") une todos los strings en uno solo (sin separador)
  // Resultado: un string HTML con todos los items del carrito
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

  // Inyecta el HTML completo del modal con items, total y formulario oculto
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

  // Muestra el formulario de envío al hacer clic en "Comprar"
  // Este listener se registra aquí (no en _registrarEventosModal) porque
  // el botón se recrea cada vez que se re-renderiza el modal
  document.getElementById("btn-ir-comprar").addEventListener("click", () => {
    document.getElementById("modal-carrito-form").style.display = "block";
    document.getElementById("btn-ir-comprar").style.display = "none";
  });
}

// ------------------------------------------------------------
// _procesarCompraModal() — PRIVADA
// Se ejecuta al hacer submit en el formulario de envío.
// 1. Recopila los datos del cliente desde los inputs
// 2. Construye el objeto pedido
// 3. Lo guarda en localStorage
// 4. Vacía el carrito y cierra el modal
// ------------------------------------------------------------
function _procesarCompraModal() {
  const carrito = obtenerDatos("carrito");

  if (carrito.length === 0) {
    alert("No puedes finalizar la compra con un carrito vacío.");
    return;
  }

  // Recopila los datos del formulario de envío
  // .trim() elimina espacios en blanco al inicio y al final
  const cliente = {
    nombre:         document.getElementById("envio-nombre").value.trim(),
    identificacion: document.getElementById("envio-id").value.trim(),
    email:          document.getElementById("envio-email").value.trim(),
    telefono:       document.getElementById("envio-telefono").value.trim(),
    direccion:      document.getElementById("envio-direccion").value.trim(),
  };

  // Calcula el total del pedido
  const totalPedido = carrito.reduce(
    (sum, item) => sum + item.precio * item.cantidad,
    0
  );

  // Construye el objeto pedido completo
  // Date.now() genera un timestamp único como ID (milisegundos desde 1970)
  // new Date().toISOString() genera la fecha en formato estándar ISO 8601
  // NOTA: el status no se guarda aquí → se agrega en 02-admin.js al despachar
  const nuevoPedido = {
    id: Date.now(),
    fecha: new Date().toISOString(),
    cliente,          // Shorthand: equivale a cliente: cliente
    productos: carrito,
    total: totalPedido,
  };

  // Lee los pedidos existentes, agrega el nuevo y guarda todo
  const pedidos = obtenerDatos("pedidos");
  pedidos.push(nuevoPedido);
  guardarDatos("pedidos", pedidos);

  // Vacía el carrito después de la compra
  guardarDatos("carrito", []);
  actualizarContadorCarrito();

  _cerrarModalCarrito();
  alert("¡Compra realizada con éxito! Tu pedido está en camino. 🏁");
}
