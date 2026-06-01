export function inicializarDB() {
  if (!localStorage.getItem("usuarios")) {
    const usuarios = [
      { email: "admin@mail.com", password: "123456", rol: "admin" },
    ];
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
  }

  if (!localStorage.getItem("categorias")) {
    const categorias = [
      { id: 1700000000001, nombre: "Red Bull Racing", descripcion: "Merch oficial del equipo campeón" },
      { id: 1700000000002, nombre: "Scuderia Ferrari", descripcion: "Merch oficial de la Scuderia" },
      { id: 1700000000003, nombre: "Mercedes-AMG", descripcion: "Merch oficial del equipo de las flechas plateadas" },
    ];
    localStorage.setItem("categorias", JSON.stringify(categorias));
  }

  if (!localStorage.getItem("productos")) {
    const productos = [
      {
        id: 1700000000010,
        codigo: "RBR-001",
        nombre: "Camiseta Red Bull 2025",
        categoria: "Red Bull Racing",
        precio: 89000,
        imagen: "https://images.unsplash.com/photo-1523381294911-8d3cead13475?w=400",
        descripcion: "Camiseta oficial del equipo Red Bull Racing temporada 2025.",
      },
      {
        id: 1700000000011,
        codigo: "RBR-002",
        nombre: "Gorra Red Bull Verstappen",
        categoria: "Red Bull Racing",
        precio: 65000,
        imagen: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400",
        descripcion: "Gorra oficial de Max Verstappen edición 2025.",
      },
      {
        id: 1700000000012,
        codigo: "FER-001",
        nombre: "Camiseta Ferrari Leclerc",
        categoria: "Scuderia Ferrari",
        precio: 95000,
        imagen: "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=400",
        descripcion: "Camiseta oficial de Charles Leclerc temporada 2025.",
      },
      {
        id: 1700000000013,
        codigo: "FER-002",
        nombre: "Sudadera Ferrari Scuderia",
        categoria: "Scuderia Ferrari",
        precio: 130000,
        imagen: "https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=400",
        descripcion: "Sudadera oficial de la Scuderia Ferrari con logo bordado.",
      },
      {
        id: 1700000000014,
        codigo: "MER-001",
        nombre: "Polo Mercedes-AMG Hamilton",
        categoria: "Mercedes-AMG",
        precio: 110000,
        imagen: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=400",
        descripcion: "Polo oficial del equipo Mercedes-AMG Petronas 2025.",
      },
    ];
    localStorage.setItem("productos", JSON.stringify(productos));
  }

  if (!localStorage.getItem("pedidos")) {
    const pedidos = [
      {
        id: 1700000000020,
        fecha: "2025-03-10T14:22:00.000Z",
        status: "despachado",
        cliente: {
          nombre: "Carlos Ramírez",
          identificacion: "1023456789",
          email: "carlos@email.com",
          telefono: "3101234567",
          direccion: "Carrera 15 # 80-20, Bogotá",
        },
        productos: [
          { id: 1700000000010, nombre: "Camiseta Red Bull 2025", precio: 89000, cantidad: 1, imagen: "https://images.unsplash.com/photo-1523381294911-8d3cead13475?w=400" },
          { id: 1700000000011, nombre: "Gorra Red Bull Verstappen", precio: 65000, cantidad: 1, imagen: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400" },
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
          { id: 1700000000012, nombre: "Camiseta Ferrari Leclerc", precio: 95000, cantidad: 2, imagen: "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=400" },
        ],
        total: 190000,
      },
    ];
    localStorage.setItem("pedidos", JSON.stringify(pedidos));
  }
}

export function obtenerDatos(clave) {
  const datos = localStorage.getItem(clave);
  return datos ? JSON.parse(datos) : [];
}

export function guardarDatos(clave, datos) {
  localStorage.setItem(clave, JSON.stringify(datos));
}
