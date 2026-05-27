export function inicializarDB() {
  if (!localStorage.getItem("usuarios")) {
    const usuarios = [
      { email: "fcaguileraj7@gmail.com", password: "123456", rol: "admin" },
    ];
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
  }

  if (!localStorage.getItem("categorias")) {
    localStorage.setItem("categorias", JSON.stringify([]));
  }

  if (!localStorage.getItem("productos")) {
    localStorage.setItem("productos", JSON.stringify([]));
  }

  if (!localStorage.getItem("pedidos")) {
    localStorage.setItem("pedidos", JSON.stringify([]));
  }
}

export function obtenerDatos(clave) {
  const datos = localStorage.getItem(clave);
  return datos ? JSON.parse(datos) : [];
}

export function guardarDatos(clave, datos) {
  localStorage.setItem(clave, JSON.stringify(datos));
}
