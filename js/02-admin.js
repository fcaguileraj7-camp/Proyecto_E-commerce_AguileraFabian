// ============================================================
// 02-admin.js — Panel de Administración (04-admin.html)
// ============================================================
// Módulo más extenso del proyecto. Controla los tres módulos
// del dashboard: Categorías, Productos y Pedidos.
// Arquitectura: cada tab reemplaza el innerHTML de #admin-content
// con el HTML del módulo, luego activa su lógica con JS.
// ============================================================

// --- Protección de ruta ---
// Este código se ejecuta ANTES del DOMContentLoaded porque está
// en el nivel superior del módulo (no dentro de ninguna función).
// Si no hay sesión activa, redirige al login inmediatamente.
// Esto evita que alguien acceda a 04-admin.html directamente por URL.
const sesionActiva = localStorage.getItem("sesionActiva");

if (!sesionActiva) {
  window.location.href = "03-login.html";
}

// --- Cierre de sesión ---
// Elimina la clave "sesionActiva" del localStorage y redirige al login.
// Sin esta clave, la protección de ruta de arriba bloqueará el acceso.
const btnLogout = document.getElementById("btn-logout");

btnLogout.addEventListener("click", () => {
  localStorage.removeItem("sesionActiva");
  window.location.href = "03-login.html";
});

import { obtenerDatos, guardarDatos } from './04-db.js';

// Referencias a elementos del DOM que se usan en múltiples funciones
const adminContent = document.getElementById('admin-content');
const tabCategorias = document.getElementById('tab-categorias');

// ============================================================
// MÓDULO DE CATEGORÍAS
// ============================================================

tabCategorias.addEventListener('click', () => {
    renderModuloCategorias();
});

// ------------------------------------------------------------
// renderModuloCategorias()
// Inyecta el HTML del módulo (tabla + modal) en #admin-content.
// Luego llama a activarLogicaCategorias() para registrar los eventos.
// Patrón: separar la estructura HTML de la lógica JS.
// ------------------------------------------------------------
function renderModuloCategorias() {
    adminContent.innerHTML = `
        <div class="modulo-header">
            <h2>Gestión de Categorías</h2>
            <button id="btn-agregar-categoria">Agregar Categoría</button>
        </div>
        
        <table border="1" style="width: 100%; margin-top: 20px; text-align: left;">
            <thead>
                <tr>
                    <th>Nombre</th>
                    <th>Descripción</th>
                    <th>Acciones</th>
                </tr>
            </thead>
            <tbody id="lista-categorias">
                </tbody>
        </table>

        <div id="modal-categoria" style="display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); justify-content: center; align-items: center;">
            <div style="background: white; padding: 30px; border-radius: 8px; width: 300px;">
                <h3 id="modal-titulo">Nueva Categoría</h3>
                <form id="form-categoria">
                    <div style="margin-bottom: 15px;">
                        <label for="cat-nombre">Nombre:</label><br>
                        <input type="text" id="cat-nombre" required style="width: 100%;">
                    </div>
                    <div style="margin-bottom: 15px;">
                        <label for="cat-descripcion">Descripción:</label><br>
                        <input type="text" id="cat-descripcion" required style="width: 100%;">
                    </div>
                    <button type="submit">Guardar</button>
                    <button type="button" id="btn-cerrar-modal">Cancelar</button>
                </form>
            </div>
        </div>
    `;

    activarLogicaCategorias();
}

// ------------------------------------------------------------
// activarLogicaCategorias()
// Registra todos los eventos del módulo de categorías.
// Variable clave: categoriaIdEditando
//   - null → el form está en modo CREAR
//   - número → el form está en modo EDITAR (guarda el id de la cat a editar)
// ------------------------------------------------------------
function activarLogicaCategorias() {
    const btnAgregar = document.getElementById('btn-agregar-categoria');
    const modal = document.getElementById('modal-categoria');
    const btnCerrarModal = document.getElementById('btn-cerrar-modal');
    const formCategoria = document.getElementById('form-categoria');

    // Variable de estado: controla si el form crea o edita
    let categoriaIdEditando = null;

    listarCategorias(); // Pinta la tabla al cargar el módulo

    // Abrir modal en modo CREAR
    btnAgregar.addEventListener('click', () => {
        categoriaIdEditando = null;          // Resetea el modo a "crear"
        document.getElementById('modal-titulo').textContent = 'Nueva Categoría';
        formCategoria.reset();               // Limpia los inputs del form
        modal.style.display = 'flex';
    });

    // Cerrar modal sin guardar
    btnCerrarModal.addEventListener('click', () => {
        modal.style.display = 'none';
        formCategoria.reset();
    });

    // Submit del formulario: maneja tanto CREAR como EDITAR
    formCategoria.addEventListener('submit', (e) => {
        e.preventDefault();

        const nombre = document.getElementById('cat-nombre').value.trim();
        const descripcion = document.getElementById('cat-descripcion').value.trim();
        let categorias = obtenerDatos('categorias');

        if (categoriaIdEditando) {
            // --- Modo EDITAR: Array.map() ---
            // Recorre el array y reemplaza la categoría que coincide con el id.
            // Spread operator {...cat} copia todas las propiedades y las sobreescribe
            // con los nuevos valores de nombre y descripcion.
            categorias = categorias.map(cat => {
                if (cat.id === categoriaIdEditando) {
                    return { ...cat, nombre, descripcion };
                }
                return cat;
            });
            alert("¡Categoría actualizada con éxito!");
        } else {
            // --- Modo CREAR: Array.push() ---
            // Date.now() genera un ID único basado en el timestamp actual
            const nuevaCategoria = {
                id: Date.now(),
                nombre: nombre,
                descripcion: descripcion
            };
            categorias.push(nuevaCategoria);
            alert("¡Categoría guardada con éxito!");
        }

        guardarDatos('categorias', categorias);
        modal.style.display = 'none';
        formCategoria.reset();
        listarCategorias(); // Re-renderiza la tabla con los datos actualizados
    });

    // --- Delegación de eventos en la tabla ---
    // Un listener en el tbody captura clics en los botones de cada fila.
    // data-id en cada botón identifica qué categoría se quiere editar/eliminar.
    document.getElementById('lista-categorias').addEventListener('click', (e) => {
        const id = Number(e.target.dataset.id);

        if (e.target.classList.contains('btn-editar-cat')) {
            const categorias = obtenerDatos('categorias');

            // .find() busca la categoría por id para pre-llenar el formulario
            const catAEditar = categorias.find(cat => cat.id === id);

            if (catAEditar) {
                categoriaIdEditando = catAEditar.id; // Activa el modo EDITAR
                document.getElementById('modal-titulo').textContent = 'Editar Categoría';
                document.getElementById('cat-nombre').value = catAEditar.nombre;
                document.getElementById('cat-descripcion').value = catAEditar.descripcion;
                modal.style.display = 'flex';
            }
        }

        if (e.target.classList.contains('btn-eliminar-cat')) {
            if (confirm("¿Estás seguro de que deseas eliminar esta categoría?")) {
                const categorias = obtenerDatos('categorias');

                // Array.filter() crea un nuevo array excluyendo la categoría eliminada
                const categoriasFiltradas = categorias.filter(cat => cat.id !== id);
                guardarDatos('categorias', categoriasFiltradas);
                alert("Categoría eliminada correctamente.");
                listarCategorias();
            }
        }
    });
}

// ------------------------------------------------------------
// listarCategorias()
// Renderiza las filas de la tabla de categorías.
// Cada fila tiene botones con data-id para identificar el registro.
// ------------------------------------------------------------
function listarCategorias() {
    const listaCategorias = document.getElementById('lista-categorias');
    const categorias = obtenerDatos('categorias');

    listaCategorias.innerHTML = ''; // Limpia antes de re-pintar

    if (categorias.length === 0) {
        listaCategorias.innerHTML = `<tr><td colspan="3" style="text-align: center;">No hay categorías registradas.</td></tr>`;
        return;
    }

    categorias.forEach(cat => {
        const fila = document.createElement('tr');
        // data-id="${cat.id}" es el atributo que lee e.target.dataset.id en el listener
        fila.innerHTML = `
            <td>${cat.nombre}</td>
            <td>${cat.descripcion}</td>
            <td>
                <button class="btn-editar-cat" data-id="${cat.id}">Editar</button>
                <button class="btn-eliminar-cat" data-id="${cat.id}">Eliminar</button>
            </td>
        `;
        listaCategorias.appendChild(fila);
    });
}

// ============================================================
// MÓDULO DE PRODUCTOS
// ============================================================
// Misma arquitectura que categorías.
// Diferencia: el formulario tiene más campos y un <select>
// de categorías que se puebla dinámicamente.

const tabProductos = document.getElementById('tab-productos');

tabProductos.addEventListener('click', () => {
    renderModuloProductos();
});

function renderModuloProductos() {
    adminContent.innerHTML = `
        <div class="modulo-header">
            <h2>Gestión de Productos</h2>
            <button id="btn-agregar-producto">Agregar Producto</button>
        </div>
        
        <table border="1" style="width: 100%; margin-top: 20px; text-align: left;">
            <thead>
                <tr>
                    <th>Código</th>
                    <th>Imagen</th>
                    <th>Nombre</th>
                    <th>Categoría</th>
                    <th>Precio</th>
                    <th>Acciones</th>
                </tr>
            </thead>
            <tbody id="lista-productos">
                </tbody>
        </table>

        <div id="modal-producto" style="display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); justify-content: center; align-items: center; overflow-y: auto;">
            <div style="background: white; padding: 30px; border-radius: 8px; width: 400px; max-height: 90vh; overflow-y: auto;">
                <h3 id="modal-prod-titulo">Nuevo Producto</h3>
                <form id="form-producto">
                    <div style="margin-bottom: 10px;">
                        <label>Código:</label><br>
                        <input type="text" id="prod-codigo" required style="width: 100%;">
                    </div>
                    <div style="margin-bottom: 10px;">
                        <label>Nombre:</label><br>
                        <input type="text" id="prod-nombre" required style="width: 100%;">
                    </div>
                    <div style="margin-bottom: 10px;">
                        <label>Categoría:</label><br>
                        <select id="prod-categoria" required style="width: 100%;">
                            <option value="">Seleccione una categoría...</option>
                            </select>
                    </div>
                    <div style="margin-bottom: 10px;">
                        <label>Precio:</label><br>
                        <input type="number" id="prod-precio" required style="width: 100%;" min="0">
                    </div>
                    <div style="margin-bottom: 10px;">
                        <label>URL Imagen:</label><br>
                        <input type="url" id="prod-imagen" required style="width: 100%;">
                    </div>
                    <div style="margin-bottom: 10px;">
                        <label>Descripción:</label><br>
                        <textarea id="prod-descripcion" required style="width: 100%;"></textarea>
                    </div>
                    <button type="submit">Guardar</button>
                    <button type="button" id="btn-cerrar-modal-prod">Cancelar</button>
                </form>
            </div>
        </div>
    `;

    activarLogicaProductos();
}

function activarLogicaProductos() {
    const btnAgregar = document.getElementById('btn-agregar-producto');
    const modal = document.getElementById('modal-producto');
    const btnCerrarModal = document.getElementById('btn-cerrar-modal-prod');
    const formProducto = document.getElementById('form-producto');
    let productoIdEditando = null; // null = crear, número = editar

    cargarSelectCategorias(); // Puebla el <select> con las categorías existentes
    listarProductos();

    btnAgregar.addEventListener('click', () => {
        productoIdEditando = null;
        document.getElementById('modal-prod-titulo').textContent = 'Nuevo Producto';
        formProducto.reset();
        modal.style.display = 'flex';
    });

    btnCerrarModal.addEventListener('click', () => {
        modal.style.display = 'none';
        formProducto.reset();
    });

    formProducto.addEventListener('submit', (e) => {
        e.preventDefault();

        // Lee todos los campos del formulario
        const codigo = document.getElementById('prod-codigo').value.trim();
        const nombre = document.getElementById('prod-nombre').value.trim();
        const categoria = document.getElementById('prod-categoria').value;
        const precio = Number(document.getElementById('prod-precio').value); // String → Number
        const imagen = document.getElementById('prod-imagen').value.trim();
        const descripcion = document.getElementById('prod-descripcion').value.trim();

        let productos = obtenerDatos('productos');

        if (productoIdEditando) {
            // Editar: .map() reemplaza el producto que coincide con el id
            // Shorthand properties: { codigo } equivale a { codigo: codigo }
            productos = productos.map(p => p.id === productoIdEditando ? { ...p, codigo, nombre, categoria, precio, imagen, descripcion } : p);
            alert("¡Producto actualizado!");
        } else {
            // Crear: construye el objeto y lo agrega al array
            const nuevoProducto = { id: Date.now(), codigo, nombre, categoria, precio, imagen, descripcion };
            productos.push(nuevoProducto);
            alert("¡Producto creado!");
        }

        guardarDatos('productos', productos);
        modal.style.display = 'none';
        listarProductos();
    });

    document.getElementById('lista-productos').addEventListener('click', (e) => {
        const id = Number(e.target.dataset.id);

        if (e.target.classList.contains('btn-editar-prod')) {
            // .find() busca el producto para pre-llenar el formulario
            const p = obtenerDatos('productos').find(prod => prod.id === id);
            if (p) {
                productoIdEditando = p.id;
                document.getElementById('modal-prod-titulo').textContent = 'Editar Producto';
                document.getElementById('prod-codigo').value = p.codigo;
                document.getElementById('prod-nombre').value = p.nombre;
                document.getElementById('prod-categoria').value = p.categoria;
                document.getElementById('prod-precio').value = p.precio;
                document.getElementById('prod-imagen').value = p.imagen;
                document.getElementById('prod-descripcion').value = p.descripcion;
                modal.style.display = 'flex';
            }
        }

        if (e.target.classList.contains('btn-eliminar-prod')) {
            if (confirm("¿Seguro que deseas eliminar este producto?")) {
                let productos = obtenerDatos('productos');
                // .filter() excluye el producto con el id seleccionado
                productos = productos.filter(prod => prod.id !== id);
                guardarDatos('productos', productos);
                listarProductos();
            }
        }
    });
}

// ------------------------------------------------------------
// cargarSelectCategorias()
// Puebla el <select> del formulario de productos con las
// categorías existentes en localStorage.
// Se llama cada vez que se abre el módulo de productos para
// que refleje las categorías actuales.
// ------------------------------------------------------------
function cargarSelectCategorias() {
    const select = document.getElementById('prod-categoria');
    const categorias = obtenerDatos('categorias');
    
    categorias.forEach(cat => {
        const option = document.createElement('option');
        option.value = cat.nombre;
        option.textContent = cat.nombre;
        select.appendChild(option);
    });
}

function listarProductos() {
    const lista = document.getElementById('lista-productos');
    const productos = obtenerDatos('productos');
    lista.innerHTML = '';

    if (productos.length === 0) {
        lista.innerHTML = `<tr><td colspan="6" style="text-align: center;">No hay productos registrados.</td></tr>`;
        return;
    }

    productos.forEach(p => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${p.codigo}</td>
            <td><img src="${p.imagen}" alt="${p.nombre}" width="50" style="border-radius:5px;"></td>
            <td>${p.nombre}</td>
            <td>${p.categoria}</td>
            <td>$${p.precio}</td>
            <td>
                <button class="btn-editar-prod" data-id="${p.id}">Editar</button>
                <button class="btn-eliminar-prod" data-id="${p.id}">Eliminar</button>
            </td>
        `;
        lista.appendChild(tr);
    });
}

// ============================================================
// MÓDULO DE PEDIDOS
// ============================================================

const tabPedidos = document.getElementById('tab-pedidos');

tabPedidos.addEventListener('click', () => {
    renderModuloPedidos();
});

function renderModuloPedidos() {
    adminContent.innerHTML = `
        <div class="modulo-header">
            <h2>Gestión de Pedidos</h2>
            <p>Historial de compras de los clientes</p>
        </div>
        
        <table border="1" style="width: 100%; margin-top: 20px; text-align: left;">
            <thead>
                <tr>
                    <th>Fecha</th>
                    <th>Cliente</th>
                    <th>Identificación</th>
                    <th>Total</th>
                    <th>Estado</th>
                    <th>Acciones</th>
                </tr>
            </thead>
            <tbody id="lista-pedidos">
                </tbody>
        </table>

        <div id="modal-pedido" style="display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); justify-content: center; align-items: center; overflow-y: auto;">
            <div style="background: white; padding: 30px; border-radius: 8px; width: 500px; max-height: 90vh; overflow-y: auto;">
                <h3>Detalle del Pedido</h3>
                
                <div id="detalle-cliente" style="margin-bottom: 20px; background: #f0f0f0; padding: 10px; border-radius: 5px;">
                    </div>

                <h4>Productos Comprados:</h4>
                <ul id="detalle-productos" style="list-style: none; padding: 0;">
                    </ul>
                
                <h3 style="text-align: right;">Total: $<span id="detalle-total">0</span></h3>
                
                <div style="display: flex; gap: 10px; margin-top: 15px;">
                    <button type="button" id="btn-despachar-pedido">🚚 Despachar</button>
                    <button type="button" id="btn-cerrar-modal-pedido">Cerrar Detalle</button>
                </div>
            </div>
        </div>
    `;

    activarLogicaPedidos();
}

function activarLogicaPedidos() {
    const modal = document.getElementById('modal-pedido');
    const btnCerrarModal = document.getElementById('btn-cerrar-modal-pedido');

    btnCerrarModal.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    listarPedidos();

    // Delegación de eventos en la tabla de pedidos
    document.getElementById('lista-pedidos').addEventListener('click', (e) => {
        const id = Number(e.target.dataset.id);

        if (e.target.classList.contains('btn-ver-detalle')) {
            mostrarDetallePedido(id);
        }

        if (e.target.classList.contains('btn-eliminar-pedido')) {
            if (confirm('¿Seguro que deseas eliminar este pedido?')) {
                let pedidos = obtenerDatos('pedidos');
                pedidos = pedidos.filter(p => p.id !== id);
                guardarDatos('pedidos', pedidos);
                listarPedidos();
            }
        }
    });
}

// ------------------------------------------------------------
// listarPedidos()
// Renderiza la tabla de pedidos ordenada de más reciente a más antiguo.
// Usa .sort() con comparación de fechas convertidas a objetos Date.
// Muestra un badge de color según el status del pedido.
// ------------------------------------------------------------
function listarPedidos() {
    const lista = document.getElementById('lista-pedidos');
    let pedidos = obtenerDatos('pedidos');
    
    lista.innerHTML = '';

    if (pedidos.length === 0) {
        lista.innerHTML = `<tr><td colspan="6" style="text-align: center;">Aún no hay pedidos registrados.</td></tr>`;
        return;
    }

    // --- Array.sort() ---
    // Ordena el array IN PLACE (modifica el original).
    // La función comparadora devuelve:
    //   negativo → a va antes que b
    //   positivo → b va antes que a
    //   0 → igual
    // new Date(string) convierte el string ISO a objeto Date para comparar.
    // b - a → orden descendente (más reciente primero)
    pedidos.sort((a, b) => new Date(b.fecha) - new Date(a.fecha));

    pedidos.forEach(pedido => {
        const tr = document.createElement('tr');
        // toLocaleString() formatea la fecha según la configuración regional del navegador
        const fechaFormateada = new Date(pedido.fecha).toLocaleString();
        const despachado = pedido.status === 'despachado';

        tr.innerHTML = `
            <td>${fechaFormateada}</td>
            <td>${pedido.cliente.nombre}</td>
            <td>${pedido.cliente.identificacion}</td>
            <td>$${pedido.total}</td>
            <td>
                <span class="badge-status ${despachado ? 'badge-despachado' : 'badge-pendiente'}">
                    ${despachado ? '🚚 Despachado' : '⏳ Pendiente'}
                </span>
            </td>
            <td>
                <button class="btn-ver-detalle" data-id="${pedido.id}">Ver Detalles</button>
                <button class="btn-eliminar-pedido" data-id="${pedido.id}">Eliminar</button>
            </td>
        `;
        lista.appendChild(tr);
    });
}

// ------------------------------------------------------------
// mostrarDetallePedido(id)
// Busca el pedido por id, llena el modal con sus datos y
// configura el botón "Despachar".
// Si el pedido ya está despachado, deshabilita el botón.
// ------------------------------------------------------------
function mostrarDetallePedido(id) {
    const pedidos = obtenerDatos('pedidos');

    // .find() busca el pedido por id
    const pedido = pedidos.find(p => p.id === id);

    if (pedido) {
        // Llena la sección de datos del cliente
        document.getElementById('detalle-cliente').innerHTML = `
            <p><strong>Nombre:</strong> ${pedido.cliente.nombre}</p>
            <p><strong>Identificación:</strong> ${pedido.cliente.identificacion}</p>
            <p><strong>Email:</strong> ${pedido.cliente.email}</p>
            <p><strong>Teléfono:</strong> ${pedido.cliente.telefono}</p>
            <p><strong>Dirección:</strong> ${pedido.cliente.direccion}</p>
        `;

        // Renderiza la lista de productos del pedido
        const listaProductos = document.getElementById('detalle-productos');
        listaProductos.innerHTML = '';
        
        pedido.productos.forEach(prod => {
            const li = document.createElement('li');
            li.style.borderBottom = "1px solid #ccc";
            li.style.padding = "10px 0";
            li.style.display = "flex";
            li.style.justifyContent = "space-between";
            li.innerHTML = `
                <span>${prod.nombre} (x${prod.cantidad})</span>
                <span>$${prod.precio * prod.cantidad}</span>
            `;
            listaProductos.appendChild(li);
        });

        document.getElementById('detalle-total').textContent = pedido.total;

        // Configura el botón despachar según el estado actual del pedido
        const btnDespachar = document.getElementById('btn-despachar-pedido');
        btnDespachar.textContent = pedido.status === 'despachado' ? '✅ Ya despachado' : '🚚 Despachar';
        btnDespachar.disabled = pedido.status === 'despachado'; // Deshabilita si ya fue despachado

        // onclick se reasigna cada vez para que capture el id correcto del pedido actual
        btnDespachar.onclick = () => {
            let pedidos = obtenerDatos('pedidos');

            // .map() actualiza solo el pedido con el id correspondiente
            // Spread + override: copia todas las propiedades y sobreescribe "status"
            pedidos = pedidos.map(p => p.id === id ? { ...p, status: 'despachado' } : p);
            guardarDatos('pedidos', pedidos);
            listarPedidos(); // Refresca la tabla para mostrar el nuevo badge
            document.getElementById('modal-pedido').style.display = 'none';
        };

        document.getElementById('modal-pedido').style.display = 'flex';
    }
}

// ============================================================
// MÓDULO DE VENTAS
// ============================================================

const tabVentas = document.getElementById('tab-ventas');

tabVentas.addEventListener('click', () => {
    renderModuloVentas();
});

function renderModuloVentas() {
    adminContent.innerHTML = `
        <div class="modulo-header">
            <h2>Gestión de Ventas</h2>
            <p>Historial de Ventas de la Tienda</p>
        </div>
        
        <table border="1" style="width: 100%; margin-top: 20px; text-align: left;">
            <thead>
                <tr>
                    <th>Fecha</th>
                    <th>Código Producto</th>
                    <th>Nombre Producto</th>
                    <th>Cantidad</th>
                    <th>Total Venta</th>
                    <th>Acciones</th>
                </tr>
            </thead>
            <tbody id="lista-ventas">
                </tbody>
        </table>

        <div id="modal-venta" style="display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); justify-content: center; align-items: center; overflow-y: auto;">
            <div style="background: white; padding: 30px; border-radius: 8px; width: 500px; max-height: 90vh; overflow-y: auto;">
                <h3>Detalle de la Venta</h3>
                
                <div id="detalle-cliente" style="margin-bottom: 20px; background: #f0f0f0; padding: 10px; border-radius: 5px;">
                    </div>

                <h4>Productos Comprados:</h4>
                <ul id="detalle-productos" style="list-style: none; padding: 0;">
                    </ul>
                
                <h3 style="text-align: right;">Total: $<span id="detalle-total">0</span></h3>
                
                <div style="display: flex; gap: 10px; margin-top: 15px;">
                    <button type="button" id="btn-despachar-pedido">🚚 Despachar</button>
                    <button type="button" id="btn-cerrar-modal-pedido">Cerrar Detalle</button>
                </div>
            </div>
        </div>
    `;

    activarLogicaVentas();
}

function activarLogicaVentas() {
    const modal = document.getElementById('modal-venta');
    const btnCerrarModal = document.getElementById('btn-cerrar-modal-venta');

    btnCerrarModal.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    listarVentas();

    document.getElementById('lista-ventas').addEventListener('click', (e) => {
        const id = Number(e.target.dataset.id);

        if (e.target.classList.contains('btn-ver-detalle')) {
            mostrarDetalleVenta(id);
        }

        if (e.target.classList.contains('btn-eliminar-venta')) {
            if (confirm('¿Seguro que deseas eliminar esta venta?')) {
                let ventas = obtenerDatos('ventas');
                ventas = ventas.filter(p => p.id !== id);
                guardarDatos('ventas', ventas);
                listarVentas();
            }
        }
    });
}

function listarVentas() {
    const lista = document.getElementById('lista-ventas');
    let ventas = obtenerDatos('ventas');
    
    lista.innerHTML = '';

    if (ventas.length === 0) {
        lista.innerHTML = `<tr><td colspan="6" style="text-align: center;">Aún no hay ventas registradas.</td></tr>`;
        return;
    }

    venta.sort((a, b) => new Date(b.fecha) - new Date(a.fecha));

    ventas.forEach(venta => {
        const tr = document.createElement('tr');
        const fechaFormateada = new Date(venta.fecha).toLocaleString();
        const despachado = venta.status === 'despachado';

        tr.innerHTML = `
            <td>${fechaFormateada}</td>
            <td>${venta.cliente.nombre}</td>
            <td>${venta.cliente.identificacion}</td>
            <td>$${venta.total}</td>
            <td>
                <span class="badge-status ${despachado ? 'badge-despachado' : 'badge-pendiente'}">
                    ${despachado ? '🚚 Despachado' : '⏳ Pendiente'}
                </span>
            </td>
            <td>
                <button class="btn-ver-detalle" data-id="${venta.id}">Ver Detalles</button>
                <button class="btn-eliminar-pedido" data-id="${venta.id}">Eliminar</button>
            </td>
        `;
        lista.appendChild(tr);
    });
}

// ------------------------------------------------------------
// mostrarDetallePedido(id)
// Busca el pedido por id, llena el modal con sus datos y
// configura el botón "Despachar".
// Si el pedido ya está despachado, deshabilita el botón.
// ------------------------------------------------------------
function mostrarDetalleVenta(id) {
    const ventas = obtenerDatos('ventas');

    // .find() busca el pedido por id
    const venta = ventas.find(p => p.id === id);

    if (venta) {
        // Llena la sección de datos del cliente
        document.getElementById('detalle-cliente').innerHTML = `
            <p><strong>Nombre:</strong> ${venta.cliente.nombre}</p>
            <p><strong>Identificación:</strong> ${venta.cliente.identificacion}</p>
            <p><strong>Email:</strong> ${venta.cliente.email}</p>
            <p><strong>Teléfono:</strong> ${venta.cliente.telefono}</p>
            <p><strong>Dirección:</strong> ${venta.cliente.direccion}</p>
        `;

        const listaProductos = document.getElementById('detalle-productos');
        listaProductos.innerHTML = '';
        
        venta.productos.forEach(prod => {
            const li = document.createElement('li');
            li.style.borderBottom = "1px solid #ccc";
            li.style.padding = "10px 0";
            li.style.display = "flex";
            li.style.justifyContent = "space-between";
            li.innerHTML = `
                <span>${prod.nombre} (x${prod.cantidad})</span>
                <span>$${prod.precio * prod.cantidad}</span>
            `;
            listaProductos.appendChild(li);
        });

        document.getElementById('detalle-total').textContent = venta.total;

        const btnDespachar = document.getElementById('btn-despachar-venta');
        btnDespachar.textContent = venta.status === 'despachado' ? '✅ Ya despachado' : '🚚 Despachar';
        btnDespachar.disabled = venta.status === 'despachado'; 

        btnDespachar.onclick = () => {
            let ventas = obtenerDatos('ventas');

            ventas = ventas.map(p => p.id === id ? { ...p, status: 'despachado' } : p);
            guardarDatos('ventas', ventas);
            listarVentas();
            document.getElementById('modal-venta').style.display = 'none';
        };

        document.getElementById('modal-ventas').style.display = 'flex';
    }
}
