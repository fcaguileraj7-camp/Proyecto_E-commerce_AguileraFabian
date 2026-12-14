// ============================================================
// 04-db.js — Módulo de Base de Datos (localStorage)
// ============================================================
// Este archivo es el ÚNICO punto de contacto con localStorage.
// Todos los demás módulos importan sus funciones para leer/escribir.
// Patrón: simula una base de datos con colecciones (arrays JSON).
// ============================================================

// ------------------------------------------------------------
// inicializarDB()
// Se llama UNA VEZ al arrancar la app (en 01-app.js).
// Verifica si cada "tabla" ya existe en localStorage.
// Si NO existe → la crea con datos semilla.
// Si YA existe → no hace nada (respeta los datos del usuario).
// CONCEPTO CLAVE: localStorage.getItem() devuelve null si la
// clave no existe, por eso el if (!...) funciona como guardia.
// ------------------------------------------------------------
export function inicializarDB() {
  // --- Usuarios ---
  // Solo hay un admin. Se guarda como array para poder escalar.
  if (!localStorage.getItem("usuarios")) {
    const usuarios = [
      { email: "admin@mail.com", password: "123456", rol: "admin" },
    ];
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
    // JSON.stringify convierte el array JS → string para guardarlo
  }

  // --- Categorías semilla ---
  // Tres equipos de F1 como categorías iniciales del catálogo.
  if (!localStorage.getItem("categorias")) {
    const categorias = [
      { id: 1700000000001, nombre: "Red Bull Racing", descripcion: "Colección inspirada en el equipo campeón" },
      { id: 1700000000002, nombre: "Scuderia Ferrari", descripcion: "Colección inspirada en la Scuderia" },
      { id: 1700000000003, nombre: "Mercedes-AMG", descripcion: "Colección inspirada en el equipo de las flechas plateadas" },
    ];
    localStorage.setItem("categorias", JSON.stringify(categorias));
  }

  // --- Productos semilla ---
  // 6 productos distribuidos entre las 3 categorías.
  // Los IDs son números fijos (no Date.now()) para que sean
  // consistentes entre sesiones y coincidan con los pedidos semilla.
  if (!localStorage.getItem("productos")) {
    const productos = [
      {
        id: 1700000000010,
        codigo: "RBR-001",
        nombre: "Camiseta Red Bull 2025",
        categoria: "Red Bull Racing",
        precio: 89000,
        imagen: "img/catalogo.png#0",
        descripcion: "Camiseta inspirada en el equipo Red Bull Racing temporada 2025.",
      },
      {
        id: 1700000000011,
        codigo: "RBR-002",
        nombre: "Gorra Red Bull Verstappen",
        categoria: "Red Bull Racing",
        precio: 65000,
        imagen: "img/catalogo.png#1",
        descripcion: "Gorra inspirada en Max Verstappen edición 2025.",
      },
      {
        id: 1700000000012,
        codigo: "FER-001",
        nombre: "Camiseta Ferrari Leclerc",
        categoria: "Scuderia Ferrari",
        precio: 95000,
        imagen: "img/catalogo.png#2",
        descripcion: "Camiseta inspirada en Charles Leclerc temporada 2025.",
      },
      {
        id: 1700000000013,
        codigo: "FER-002",
        nombre: "Sudadera Ferrari Scuderia",
        categoria: "Scuderia Ferrari",
        precio: 130000,
        imagen: "img/catalogo.png#3",
        descripcion: "Sudadera inspirada en la Scuderia Ferrari con capucha y bolsillos.",
      },
      {
        id: 1700000000014,
        codigo: "MER-001",
        nombre: "Polo Mercedes-AMG",
        categoria: "Mercedes-AMG",
        precio: 110000,
        imagen: "img/catalogo.png#4",
        descripcion: "Polo inspirado en el equipo Mercedes-AMG Petronas 2025.",
      },
    ];
    localStorage.setItem("productos", JSON.stringify(productos));
  }

  // --- Pedidos semilla ---
  // Dos pedidos de ejemplo: uno despachado y uno pendiente.
  // Muestran los dos posibles valores del campo "status".
  if (!localStorage.getItem("pedidos")) {
    const pedidos = [
      {
        id: 1700000000020,
        fecha: "2025-03-10T14:22:00.000Z", // Formato ISO 8601
        status: "despachado",              // Valores posibles: "pendiente" | "despachado"
        cliente: {
          nombre: "Carlos Ramírez",
          identificacion: "1023456789",
          email: "carlos@email.com",
          telefono: "3101234567",
          direccion: "Carrera 15 # 80-20, Bogotá",
        },
        productos: [
          { id: 1700000000010, nombre: "Camiseta Red Bull 2025", precio: 89000, cantidad: 1, imagen: "img/catalogo.png#0" },
          { id: 1700000000011, nombre: "Gorra Red Bull Verstappen", precio: 65000, cantidad: 1, imagen: "img/catalogo.png#1" },
        ],
        total: 154000,
      },
      {
        id: 1700000000021,
        fecha: "2025-04-02T09:45:00.000Z",
        status: "pendiente",
        cliente: {
          nombre: "Valentina Torres",
          identificacion: "1098765432",
          email: "valentina@email.com",
          telefono: "3209876543",
          direccion: "Calle 50 # 30-10, Medellín",
        },
        productos: [
          { id: 1700000000012, nombre: "Camiseta Ferrari Leclerc", precio: 95000, cantidad: 2, imagen: "img/catalogo.png#2" },
        ],
        total: 190000,
      },
    ];
    localStorage.setItem("pedidos", JSON.stringify(pedidos));
  }

  if (!localStorage.getItem("ventas")) {
    guardarDatos("ventas", obtenerDatos("pedidos").filter(p => p.status === "despachado"));
  }
  // Actualiza solo las fotos originales de instalaciones anteriores.
  if (!localStorage.getItem("drs.catalogo.v2")) {
    const fotos = ['https://images.unsplash.com/photo-1523381294911-8d3cead13475?w=400', 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400', 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=400', 'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=400', 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=400'];
    const productos = obtenerDatos("productos");
    for (const p of productos) {
      const i = fotos.indexOf(p.imagen);
      if (i >= 0 && p.id === 1700000000010 + i) p.imagen = "img/catalogo.png#" + i;
    }
    if (obtenerDatos("categorias").some(c => c.nombre === "Mercedes-AMG") && !productos.some(p => p.codigo === "MER-002" || p.id === 1700000000015)) {
      productos.push({id:1700000000015, codigo:"MER-002", nombre:"Gorra Mercedes-AMG",
        categoria:"Mercedes-AMG", precio:72000, imagen:"img/catalogo.png#5",
        descripcion:"Gorra negra con visera curva, estrella plateada y detalles en turquesa."});
    }
    guardarDatos("productos", productos);
    localStorage.setItem("drs.catalogo.v2","1");
  }
}

// ------------------------------------------------------------
// obtenerDatos(clave)
// Lee y parsea un array desde localStorage.
// JSON.parse convierte el string guardado → array/objeto JS.
// Si la clave no existe devuelve [] para evitar errores al iterar.
// CONCEPTO CLAVE: operador ternario → condición ? valorSi : valorNo
// ------------------------------------------------------------
export function obtenerDatos(clave) {
  const datos = localStorage.getItem(clave);
  return datos ? JSON.parse(datos) : [];
}

// ------------------------------------------------------------
// guardarDatos(clave, datos)
// Serializa y guarda un array en localStorage.
// Siempre recibe el array COMPLETO y lo sobreescribe.
// Patrón de uso: leer → modificar en memoria → guardar todo.
// ------------------------------------------------------------
export function guardarDatos(clave, datos) {
  localStorage.setItem(clave, JSON.stringify(datos));
}
