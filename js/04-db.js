// js/04-db.js

/**
 * Inicializa las tablas vacías y el usuario administrador por defecto
 * si es la primera vez que se abre la página.
 */
export function inicializarDB() {
  // 1. Crear el usuario admin que pide el requerimiento
  if (!localStorage.getItem("usuarios")) {
    const usuarios = [
      { email: "fcaguileraj7@gmail.com", password: "123456", rol: "admin" },
    ];
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
  }

  // 2. Crear las "tablas" vacías si no existen
  if (!localStorage.getItem("categorias")) {
    localStorage.setItem("categorias", JSON.stringify([]));
  }

  if (!localStorage.getItem("productos")) {
    localStorage.setItem("productos", JSON.stringify([]));
  }

  if (!localStorage.getItem("pedidos")) {
    localStorage.setItem("pedidos", JSON.stringify([]));
  }

  console.log("Base de datos inicializada correctamente.");
}

/**
 * Función genérica para obtener cualquier dato del localStorage
 */
export function obtenerDatos(clave) {
  const datos = localStorage.getItem(clave);
  return datos ? JSON.parse(datos) : [];
}

/**
 * Función genérica para guardar o actualizar datos en el localStorage
 */
export function guardarDatos(clave, datos) {
  localStorage.setItem(clave, JSON.stringify(datos));
}
