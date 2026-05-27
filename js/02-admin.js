// js/02-admin.js

// --- 1. PROTECCIÓN DE RUTA (Guard) ---
const sesionActiva = localStorage.getItem("sesionActiva");

// Si no hay sesión activa, redirigimos inmediatamente al login
if (!sesionActiva) {
  window.location.href = "03-login.html";
}

// --- 2. CERRAR SESIÓN ---
const btnLogout = document.getElementById("btn-logout");

btnLogout.addEventListener("click", () => {
  // Eliminamos la bandera de sesión del localStorage
  localStorage.removeItem("sesionActiva");

  // Redirigimos al login
  window.location.href = "03-login.html";
});

// js/02-admin.js (Continuación)

// Importamos obtenerDatos y guardarDatos (asegúrate de que estén en la parte superior del archivo)
import { obtenerDatos, guardarDatos } from './04-db.js';

// --- 3. NAVEGACIÓN DEL DASHBOARD ---
const adminContent = document.getElementById('admin-content');
const tabCategorias = document.getElementById('tab-categorias');

// Escuchamos el clic en el botón de Categorías
tabCategorias.addEventListener('click', () => {
    renderModuloCategorias();
});

// Función para pintar la vista de Categorías
function renderModuloCategorias() {
    // Inyectamos el HTML dinámicamente usando Template Literals (las comillas invertidas ` `)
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

    // Una vez el HTML existe en el DOM, activamos la lógica del Modal
    activarLogicaCategorias();
}

// js/02-admin.js (Actualización del Módulo de Categorías)

function activarLogicaCategorias() {
    const btnAgregar = document.getElementById('btn-agregar-categoria');
    const modal = document.getElementById('modal-categoria');
    const btnCerrarModal = document.getElementById('btn-cerrar-modal');
    const formCategoria = document.getElementById('form-categoria');
    
    // Variable para saber si estamos editando o creando
    let categoriaIdEditando = null;

    // Cargar la lista de categorías apenas se abre el módulo
    listarCategorias();

    // Mostrar el modal para CREAR nueva categoría
    btnAgregar.addEventListener('click', () => {
        categoriaIdEditando = null; // Limpiamos el ID para asegurarnos de que es una creación
        document.getElementById('modal-titulo').textContent = 'Nueva Categoría';
        formCategoria.reset();
        modal.style.display = 'flex';
    });

    // Ocultar el modal
    btnCerrarModal.addEventListener('click', () => {
        modal.style.display = 'none';
        formCategoria.reset();
    });

    // GUARDAR (Crear o Editar)
    formCategoria.addEventListener('submit', (e) => {
        e.preventDefault();

        const nombre = document.getElementById('cat-nombre').value.trim();
        const descripcion = document.getElementById('cat-descripcion').value.trim();
        
        // Traemos las categorías actuales
        let categorias = obtenerDatos('categorias');

        if (categoriaIdEditando) {
            // --- MODO EDICIÓN ---
            categorias = categorias.map(cat => {
                if (cat.id === categoriaIdEditando) {
                    return { ...cat, nombre, descripcion }; // Actualizamos los campos
                }
                return cat;
            });
            alert("¡Categoría actualizada con éxito!"); // Mensaje requerido
        } else {
            // --- MODO CREACIÓN ---
            // Creamos el nuevo objeto categoría
            const nuevaCategoria = {
                id: Date.now(), // ID único basado en tiempo
                nombre: nombre,
                descripcion: descripcion
            };
            
            // Agregamos al array (Carpeta 05-objetos / arrays)
            categorias.push(nuevaCategoria);
            alert("¡Categoría guardada con éxito!"); // Mensaje requerido
        }

        // Guardamos de vuelta en localStorage
        guardarDatos('categorias', categorias);

        // Refrescamos la interfaz
        modal.style.display = 'none';
        formCategoria.reset();
        listarCategorias();
    });

    // ESCUCHAR CLICS EN LA TABLA (Editar y Eliminar)
    // Usamos delegación de eventos para capturar los clics en los botones dinámicos
    document.getElementById('lista-categorias').addEventListener('click', (e) => {
        const id = Number(e.target.dataset.id); // Capturamos el ID guardado en el botón

        if (e.target.classList.contains('btn-editar-cat')) {
            // Lógica de Editar
            const categorias = obtenerDatos('categorias');
            const catAEditar = categorias.find(cat => cat.id === id);

            if (catAEditar) {
                categoriaIdEditando = catAEditar.id;
                document.getElementById('modal-titulo').textContent = 'Editar Categoría';
                document.getElementById('cat-nombre').value = catAEditar.nombre;
                document.getElementById('cat-descripcion').value = catAEditar.descripcion;
                modal.style.display = 'flex';
            }
        }

        if (e.target.classList.contains('btn-eliminar-cat')) {
            // Lógica de Eliminar con confirmación previa
            if (confirm("¿Estás seguro de que deseas eliminar esta categoría?")) {
                const categorias = obtenerDatos('categorias');
                // Filtramos para dejar por fuera la categoría que queremos borrar (Carpeta 03-ciclos/métodos)
                const categoriasFiltradas = categorias.filter(cat => cat.id !== id);
                
                guardarDatos('categorias', categoriasFiltradas);
                alert("Categoría eliminada correctamente.");
                listarCategorias();
            }
        }
    });
}

// Función para leer del localStorage y renderizar la tabla
function listarCategorias() {
    const listaCategorias = document.getElementById('lista-categorias');
    const categorias = obtenerDatos('categorias');

    // Limpiamos la tabla antes de pintar para no duplicar datos
    listaCategorias.innerHTML = '';

    if (categorias.length === 0) {
        listaCategorias.innerHTML = `<tr><td colspan="3" style="text-align: center;">No hay categorías registradas.</td></tr>`;
        return;
    }

    // Recorremos las categorías usando forEach (Carpeta 03-ciclos)
    categorias.forEach(cat => {
        const fila = document.createElement('tr');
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

// js/02-admin.js (Continuación - Módulo de Productos)

const tabProductos = document.getElementById('tab-productos');

// Escuchamos el clic en la pestaña de Productos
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

// js/02-admin.js (Continuación)

function activarLogicaProductos() {
    const btnAgregar = document.getElementById('btn-agregar-producto');
    const modal = document.getElementById('modal-producto');
    const btnCerrarModal = document.getElementById('btn-cerrar-modal-prod');
    const formProducto = document.getElementById('form-producto');
    
    let productoIdEditando = null;

    // Inicializamos la vista
    cargarSelectCategorias();
    listarProductos();

    // Mostrar modal CREAR
    btnAgregar.addEventListener('click', () => {
        productoIdEditando = null;
        document.getElementById('modal-prod-titulo').textContent = 'Nuevo Producto';
        formProducto.reset();
        modal.style.display = 'flex';
    });

    // Cerrar modal
    btnCerrarModal.addEventListener('click', () => {
        modal.style.display = 'none';
        formProducto.reset();
    });

    // Enviar formulario (Crear / Editar)
    formProducto.addEventListener('submit', (e) => {
        e.preventDefault();

        const codigo = document.getElementById('prod-codigo').value.trim();
        const nombre = document.getElementById('prod-nombre').value.trim();
        const categoria = document.getElementById('prod-categoria').value;
        const precio = Number(document.getElementById('prod-precio').value);
        const imagen = document.getElementById('prod-imagen').value.trim();
        const descripcion = document.getElementById('prod-descripcion').value.trim();

        let productos = obtenerDatos('productos');

        if (productoIdEditando) {
            // MODO EDICIÓN
            productos = productos.map(p => p.id === productoIdEditando ? { ...p, codigo, nombre, categoria, precio, imagen, descripcion } : p);
            alert("¡Producto actualizado!");
        } else {
            // MODO CREACIÓN
            const nuevoProducto = { id: Date.now(), codigo, nombre, categoria, precio, imagen, descripcion };
            productos.push(nuevoProducto);
            alert("¡Producto creado!");
        }

        guardarDatos('productos', productos);
        modal.style.display = 'none';
        listarProductos();
    });

    // Delegación de eventos para Editar/Eliminar en la tabla
    document.getElementById('lista-productos').addEventListener('click', (e) => {
        const id = Number(e.target.dataset.id);

        if (e.target.classList.contains('btn-editar-prod')) {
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
                productos = productos.filter(prod => prod.id !== id);
                guardarDatos('productos', productos);
                listarProductos();
            }
        }
    });
}

// Llena el <select> con las categorías de la DB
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

// Renderiza la tabla de productos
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

// js/02-admin.js (Continuación - Módulo de Pedidos)

const tabPedidos = document.getElementById('tab-pedidos');

// Escuchamos el clic en la pestaña de Pedidos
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

    // Cerrar modal
    btnCerrarModal.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    listarPedidos();

    // Delegación de eventos en la tabla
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

function listarPedidos() {
    const lista = document.getElementById('lista-pedidos');
    let pedidos = obtenerDatos('pedidos');
    
    lista.innerHTML = '';

    if (pedidos.length === 0) {
        lista.innerHTML = `<tr><td colspan="5" style="text-align: center;">Aún no hay pedidos registrados.</td></tr>`;
        return;
    }

    // ORDENAR POR FECHA (De más reciente a más antigua) como pide el requerimiento
    pedidos.sort((a, b) => new Date(b.fecha) - new Date(a.fecha));

    pedidos.forEach(pedido => {
        const tr = document.createElement('tr');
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

function mostrarDetallePedido(id) {
    const pedidos = obtenerDatos('pedidos');
    const pedido = pedidos.find(p => p.id === id);

    if (pedido) {
        // Llenar datos del cliente
        document.getElementById('detalle-cliente').innerHTML = `
            <p><strong>Nombre:</strong> ${pedido.cliente.nombre}</p>
            <p><strong>Identificación:</strong> ${pedido.cliente.identificacion}</p>
            <p><strong>Email:</strong> ${pedido.cliente.email}</p>
            <p><strong>Teléfono:</strong> ${pedido.cliente.telefono}</p>
            <p><strong>Dirección:</strong> ${pedido.cliente.direccion}</p>
        `;

        // Llenar lista de productos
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

        // Llenar total
        document.getElementById('detalle-total').textContent = pedido.total;

        // Botón despachar
        const btnDespachar = document.getElementById('btn-despachar-pedido');
        btnDespachar.textContent = pedido.status === 'despachado' ? '✅ Ya despachado' : '🚚 Despachar';
        btnDespachar.disabled = pedido.status === 'despachado';

        btnDespachar.onclick = () => {
            let pedidos = obtenerDatos('pedidos');
            pedidos = pedidos.map(p => p.id === id ? { ...p, status: 'despachado' } : p);
            guardarDatos('pedidos', pedidos);
            listarPedidos();
            document.getElementById('modal-pedido').style.display = 'none';
        };

        // Mostrar modal
        document.getElementById('modal-pedido').style.display = 'flex';
    }
}