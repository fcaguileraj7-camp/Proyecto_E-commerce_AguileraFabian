# 🏁 PITLANE STORE — Merch Oficial Fórmula 1

E-commerce de merchandising oficial de Fórmula 1 desarrollado como proyecto académico para la skill de JavaScript. Permite a los fanáticos de la F1 explorar y comprar productos de sus equipos y pilotos favoritos, con un panel de administración completo para gestionar el catálogo y los pedidos.

---

## Tabla de Contenidos

- [Descripción General](#descripción-general)
- [Tecnologías Utilizadas](#tecnologías-utilizadas)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Base de Datos (localStorage)](#base-de-datos-localstorage)
- [Flujo de la Aplicación](#flujo-de-la-aplicación)
- [Documentación de Archivos](#documentación-de-archivos)
  - [HTML](#html)
  - [CSS](#css)
  - [JavaScript — Módulos](#javascript--módulos)
  - [JavaScript — Web Components](#javascript--web-components)

---

## Descripción General

PITLANE STORE es una **Single Page Application (SPA)** construida con **Vanilla JavaScript** sin frameworks ni librerías externas. La aplicación tiene dos roles diferenciados:

- **Cliente:** puede navegar el catálogo, filtrar productos por equipo o nombre, ver el detalle de cada producto, agregar artículos al carrito y finalizar una compra ingresando sus datos de envío.
- **Administrador:** accede mediante login con credenciales, y desde un dashboard puede crear, editar y eliminar categorías y productos, además de visualizar, despachar y eliminar pedidos.

Toda la persistencia de datos se maneja en el navegador mediante **localStorage**, simulando una base de datos sin necesidad de un servidor backend.

---

## Tecnologías Utilizadas

| Tecnología | Uso |
|---|---|
| HTML5 | Estructura de las páginas |
| CSS3 | Estilos, paleta F1, diseño responsivo |
| JavaScript ES6+ | Lógica de negocio, módulos, eventos |
| Web Components | Componentes reutilizables (`nav-bar`, `product-card`) |
| localStorage | Persistencia de datos en el navegador |
| Google Fonts (Inter) | Tipografía del proyecto |

---

## Estructura del Proyecto

```
E-commerce_Ropa/
│
├── 01-index.html          # Página principal — catálogo de productos
├── 02-detalle.html        # Detalle de un producto individual
├── 03-login.html          # Login del administrador
├── 04-admin.html          # Dashboard de administración
├── 05-carrito.html        # Carrito de compras y checkout
│
├── css/
│   └── 01-styles.css      # Estilos globales — paleta F1
│
└── js/
    ├── 01-app.js          # Lógica de la tienda principal
    ├── 02-admin.js        # Lógica del panel de administración
    ├── 03-auth.js         # Autenticación y sesión
    ├── 04-db.js           # Módulo de base de datos (localStorage)
    ├── 05-detalle.js      # Lógica de la página de detalle
    ├── 06-carrito.js      # Módulo del carrito (compartido)
    ├── 07-checkout.js     # Lógica del carrito y finalización de compra
    └── components/
        ├── nav-bar.js     # Web Component — barra de navegación
        └── product-card.js # Web Component — tarjeta de producto
```

---

## Base de Datos (localStorage)

La aplicación utiliza `localStorage` como sistema de persistencia. Al iniciar por primera vez, `04-db.js` crea las siguientes colecciones si no existen:

### `usuarios`
Almacena las credenciales del administrador. Se inicializa con un usuario por defecto.
```json
[
  { "email": "admin@pitlane.com", "password": "123456", "rol": "admin" }
]
```

### `categorias`
Agrupa los productos por equipo o tipo de merch.
```json
[
  { "id": 1700000000000, "nombre": "Red Bull Racing", "descripcion": "Merch oficial del equipo campeón" }
]
```

### `productos`
Catálogo completo de artículos disponibles en la tienda.
```json
[
  {
    "id": 1700000000001,
    "codigo": "RBR-001",
    "nombre": "Camiseta Red Bull 2025",
    "categoria": "Red Bull Racing",
    "precio": 89000,
    "imagen": "https://url-de-imagen.com/foto.jpg",
    "descripcion": "Camiseta oficial de la temporada 2025"
  }
]
```

### `pedidos`
Historial de todas las compras realizadas por los clientes.
```json
[
  {
    "id": 1700000000002,
    "fecha": "2025-01-15T10:30:00.000Z",
    "status": "pendiente",
    "cliente": {
      "nombre": "Juan Pérez",
      "identificacion": "123456789",
      "email": "juan@email.com",
      "telefono": "3001234567",
      "direccion": "Calle 123 # 45-67"
    },
    "productos": [ ... ],
    "total": 178000
  }
]
```

### `carrito`
Estado temporal del carrito del cliente activo. Se vacía al finalizar la compra.
```json
[
  { "id": 1700000000001, "nombre": "Camiseta Red Bull 2025", "precio": 89000, "cantidad": 2, "imagen": "..." }
]
```

---

## Flujo de la Aplicación

```
01-index.html
    │
    ├── Ver producto → 02-detalle.html → Añadir al carrito
    │
    ├── Agregar al carrito (desde la card) → 05-carrito.html
    │       └── Finalizar compra → guarda pedido → regresa a 01-index.html
    │
    └── Admin Login → 03-login.html
            └── Credenciales válidas → 04-admin.html
                    ├── Tab Categorías → CRUD de categorías
                    ├── Tab Productos  → CRUD de productos
                    └── Tab Pedidos    → Ver, despachar y eliminar pedidos
```

---

## Documentación de Archivos

### HTML

---

#### `01-index.html` — Página Principal

Punto de entrada de la tienda. Contiene:

- El Web Component `<nav-bar>` con el título de la tienda y el enlace al carrito.
- Una sección **Hero** con el copy de la marca y un botón CTA que hace scroll al catálogo.
- Una sección de **filtros** con un input de búsqueda (`id="buscar-producto"`) y un select de categorías (`id="filtro-categoria"`). Estos IDs son leídos por `01-app.js` para aplicar los filtros en tiempo real.
- Una sección `id="grid-productos"` donde `01-app.js` inyecta dinámicamente los Web Components `<product-card>`.
- Un `<footer>` con el nombre de la marca y links de redes sociales.

---

#### `02-detalle.html` — Detalle del Producto

Página que muestra la información completa de un producto. Contiene:

- El Web Component `<nav-bar>` con el atributo `ocultar-login` para no mostrar el link de admin.
- Un `<main id="contenedor-detalle">` donde `05-detalle.js` inyecta todo el HTML del producto dinámicamente, incluyendo imagen, nombre, precio, descripción y el botón de añadir al carrito.
- El ID del producto se obtiene desde la URL mediante `?id=XXXX` (query string).

---

#### `03-login.html` — Login Administrativo

Formulario de acceso al panel de administración. Contiene:

- Un `<form id="login-form">` con inputs `id="email"` e `id="password"`, que son leídos por `03-auth.js`.
- Un párrafo `id="error-message"` oculto por defecto que se muestra si las credenciales son incorrectas.
- Un enlace `← Volver a la tienda` que redirige a `01-index.html`.

---

#### `04-admin.html` — Panel de Administración

Dashboard del administrador. Contiene:

- Un `<header class="admin-header">` con el título y el botón `id="btn-logout"` para cerrar sesión.
- Un `<nav class="admin-menu">` con tres botones: `id="tab-categorias"`, `id="tab-productos"` e `id="tab-pedidos"`. Cada uno dispara la renderización del módulo correspondiente en `02-admin.js`.
- Un `<main id="admin-content">` que actúa como contenedor dinámico. `02-admin.js` reemplaza su `innerHTML` completo cada vez que se cambia de módulo.

---

#### `05-carrito.html` — Carrito y Checkout

Página de resumen de compra y datos de envío. Contiene:

- El Web Component `<nav-bar>` con `ocultar-login`.
- Una tabla con `<tbody id="tabla-carrito-items">` donde `07-checkout.js` inyecta las filas de productos.
- Un `<div id="cart-empty-state">` con el estado vacío del carrito, que se muestra u oculta mediante la clase CSS `visible`.
- Un `<span id="cart-total-general">` donde se actualiza el total calculado.
- Un formulario `id="form-finalizar-compra"` con los campos de envío, cuyos IDs son leídos por `07-checkout.js` al procesar la compra.

---

### CSS

---

#### `css/01-styles.css` — Estilos Globales

Archivo único de estilos para todo el proyecto. Organizado en secciones:

**Paleta F1 (variables CSS):**
```css
:root {
    --carbon:    #15151E;  /* Fondo base */
    --carbon-2:  #1E1E2A;  /* Superficies (cards, modales) */
    --carbon-3:  #28283A;  /* Inputs y fondos secundarios */
    --border:    #35354A;  /* Bordes */
    --silver:    #C8C8C8;  /* Texto secundario */
    --silver-lt: #EFEFEF;  /* Títulos y texto principal */
    --orange:    #E8002D;  /* Rojo F1 — acento principal */
    --orange-hv: #C4001F;  /* Rojo F1 hover */
    --muted:     #8888A0;  /* Texto de apoyo */
}
```

**Secciones del archivo:**
- `BASE` — reset universal y fuente Inter
- `LAYOUT` — `.container` y `.grid-productos` (CSS Grid responsivo)
- `NAVBAR` — `.header-principal`, `.nav-links`, `#link-carrito`
- `HERO` — `.hero`, `.hero-title`, `.hero-tag`, `.hero-cta`
- `FILTROS` — `.filtros` y selectores de búsqueda
- `CARDS` — `.card`, `.card-img`, `.precio`, zoom en hover
- `BOTONES` — `.btn`, `.btn-primary`, `.btn-warning`, `.btn-success`, `.btn-danger`
- `FORMULARIOS` — `.form-control` con focus en rojo F1
- `TABLA` — `.table` para el carrito
- `LOGIN` — `.login-container` con borde superior rojo
- `ESTADO VACÍO` — `.cart-empty`, `.cart-empty.visible`
- `CARRITO` — `.cart-shipping-panel`, `.input-cambiar-cantidad`, `.btn-eliminar-item`
- `DETALLE` — neutralización de inline styles generados por `05-detalle.js`
- `ADMIN` — `.admin-header`, `.admin-menu`, `.admin-container`, `.modulo-header`
- `TABLAS ADMIN` — estilos para tablas generadas dinámicamente por JS
- `MODALES ADMIN` — estilos para los modales de categorías, productos y pedidos
- `BADGES` — `.badge-status`, `.badge-pendiente`, `.badge-despachado`
- `FOOTER` — `.footer`, `.footer-inner`, `.footer-links`
- `RESPONSIVE` — media query para pantallas menores a 640px

---

### JavaScript — Módulos

---

#### `js/04-db.js` — Base de Datos

Módulo central de persistencia. Exporta tres funciones usadas por todos los demás módulos:

**`inicializarDB()`**
Se ejecuta una sola vez al cargar `01-index.html`. Verifica si cada colección existe en `localStorage` y la crea vacía si no. También crea el usuario administrador por defecto.

**`obtenerDatos(clave)`**
Recibe el nombre de una colección (`'productos'`, `'categorias'`, `'pedidos'`, `'carrito'`, `'usuarios'`), lee el valor de `localStorage`, lo parsea con `JSON.parse()` y lo retorna como array. Si no existe, retorna un array vacío `[]`.

**`guardarDatos(clave, datos)`**
Recibe el nombre de la colección y el array actualizado, lo serializa con `JSON.stringify()` y lo guarda en `localStorage`.

---

#### `js/01-app.js` — Tienda Principal

Controla toda la lógica de `01-index.html`. Se ejecuta cuando el DOM está listo (`DOMContentLoaded`).

**Inicialización:**
1. Llama a `inicializarDB()` para garantizar que las colecciones existan.
2. Llama a `cargarFiltroCategorias()` para poblar el `<select>` con las categorías guardadas.
3. Llama a `renderizarProductos()` para pintar el catálogo inicial.
4. Registra listeners en el input de búsqueda y el select de categorías, ambos apuntando a `renderizarProductos()`.
5. Inicializa el carrito y registra un listener de delegación de eventos en `#grid-productos` para capturar clics en los botones `.btn-agregar-carrito`.

**`cargarFiltroCategorias()`**
Lee las categorías del localStorage y crea dinámicamente un `<option>` por cada una en el `<select id="filtro-categoria">`.

**`renderizarProductos()`**
Lee el texto del input de búsqueda y la categoría seleccionada. Filtra el array de productos aplicando ambos criterios simultáneamente con `.filter()`. Limpia el grid y crea un Web Component `<product-card>` por cada producto filtrado, pasándole los datos como atributos HTML.

---

#### `js/03-auth.js` — Autenticación

Controla el formulario de login de `03-login.html`.

Escucha el evento `submit` del formulario. Al dispararse, llama a `e.preventDefault()` para evitar la recarga de la página, lee los valores de email y contraseña, y los compara contra el array de `usuarios` en localStorage usando `.find()`. 

- Si encuentra coincidencia: guarda `sesionActiva: "true"` en localStorage y redirige a `04-admin.html`.
- Si no encuentra coincidencia: muestra el párrafo `#error-message` con el texto de error.

---

#### `js/02-admin.js` — Panel de Administración

Módulo más extenso del proyecto. Controla toda la lógica de `04-admin.html`.

**Protección de ruta (Route Guard):**
Al cargar el script, verifica inmediatamente si existe `sesionActiva` en localStorage. Si no existe, redirige al login antes de ejecutar cualquier otra línea.

**Cierre de sesión:**
El botón `#btn-logout` elimina `sesionActiva` del localStorage y redirige al login.

**Navegación por tabs:**
Cada tab (`#tab-categorias`, `#tab-productos`, `#tab-pedidos`) tiene un listener que llama a su función `render` correspondiente. Cada función reemplaza completamente el `innerHTML` de `#admin-content` con el HTML del módulo y luego activa su lógica.

**Módulo de Categorías:**

- `renderModuloCategorias()` — inyecta la tabla y el modal en el DOM.
- `activarLogicaCategorias()` — registra todos los eventos del módulo. Usa una variable `categoriaIdEditando` para distinguir entre modo creación y modo edición. Al hacer submit del formulario, si `categoriaIdEditando` tiene valor usa `.map()` para actualizar, si no usa `.push()` para crear.
- `listarCategorias()` — lee las categorías del localStorage y renderiza una fila `<tr>` por cada una con botones de editar y eliminar que llevan el `data-id` del registro.
- La delegación de eventos en `#lista-categorias` captura los clics en `.btn-editar-cat` y `.btn-eliminar-cat` usando el `data-id` del botón clickeado.

**Módulo de Productos:**

Sigue la misma arquitectura que categorías. Agrega la función `cargarSelectCategorias()` que puebla el `<select>` del formulario con las categorías existentes, garantizando que un producto siempre pertenezca a una categoría válida.

**Módulo de Pedidos:**

- `renderModuloPedidos()` — inyecta la tabla con columna de estado y el modal de detalle.
- `listarPedidos()` — ordena los pedidos de más reciente a más antiguo con `.sort()` y renderiza cada fila con un badge de estado (`.badge-pendiente` o `.badge-despachado`) según el campo `status` del pedido.
- `mostrarDetallePedido(id)` — busca el pedido por ID, llena el modal con los datos del cliente y la lista de productos comprados. Configura el botón `#btn-despachar-pedido`: si el pedido ya está despachado lo deshabilita; si no, al hacer clic actualiza el campo `status: 'despachado'` en localStorage usando `.map()`, refresca la tabla y cierra el modal.
- La delegación de eventos en `#lista-pedidos` captura clics en `.btn-ver-detalle` y `.btn-eliminar-pedido`.

---

#### `js/05-detalle.js` — Detalle del Producto

Controla `02-detalle.html`. Lee el parámetro `id` de la URL con `URLSearchParams`, busca el producto en localStorage con `.find()` y renderiza el HTML completo del detalle en `#contenedor-detalle`. Si no hay ID en la URL o el producto no existe, redirige al inicio. Registra el evento del botón `#btn-add-carrito` para llamar a `agregarAlCarrito()`.

---

#### `js/06-carrito.js` — Módulo del Carrito

Módulo compartido exportado e importado por `01-app.js`, `05-detalle.js` y `07-checkout.js`.

**`inicializarCarrito()`**
Crea el array vacío del carrito en localStorage si no existe y llama a `actualizarContadorCarrito()`.

**`agregarAlCarrito(idProducto, cantidad)`**
Busca el producto en la colección `productos`. Luego busca si ya existe en el carrito con `.findIndex()`. Si existe, incrementa su cantidad; si no, lo agrega con spread operator `{ ...producto, cantidad }`. Guarda el carrito actualizado y muestra un `alert` de confirmación.

**`actualizarContadorCarrito()`**
Lee el carrito, suma todas las cantidades con `.reduce()` y actualiza el texto del elemento `#link-carrito` en el navbar.

---

#### `js/07-checkout.js` — Checkout y Finalización

Controla `05-carrito.html`.

**`renderizarTablaCarrito()`**
Lee el carrito del localStorage. Si está vacío, activa el estado vacío añadiendo la clase `visible` al elemento `#cart-empty-state`. Si tiene productos, crea una fila `<tr>` por cada item con su imagen, nombre, precio unitario, input de cantidad y botón de eliminar. Calcula el subtotal por item y el total general. Al terminar llama a `activarEventosTabla()`.

**`activarEventosTabla()`**
Registra dos tipos de eventos:
- **Cambio de cantidad:** cada `input.input-cambiar-cantidad` escucha el evento `change`. Al cambiar, actualiza la cantidad del item en localStorage con `.map()` y vuelve a renderizar la tabla.
- **Eliminar item:** cada `.btn-eliminar-item` escucha `click`. Al hacer clic, filtra el carrito con `.filter()` para excluir el item y vuelve a renderizar.

**`procesarCompra(e)`**
Se ejecuta al hacer submit del formulario de envío. Recopila todos los datos del cliente desde los inputs por ID. Calcula el total con `.reduce()`. Construye el objeto `nuevoPedido` con `id: Date.now()` como identificador único, la fecha en formato ISO, los datos del cliente, el array de productos y el total. Guarda el pedido en la colección `pedidos`, vacía el carrito y redirige al inicio.

---

### JavaScript — Web Components

---

#### `js/components/nav-bar.js` — Componente NavBar

Web Component personalizado registrado como `<nav-bar>`. Hereda de `HTMLElement`.

**`connectedCallback()`**
Se ejecuta automáticamente cuando la etiqueta `<nav-bar>` es insertada en el DOM. Lee tres atributos:

- `titulo` — texto del logo/nombre de la tienda.
- `link-volver` — href del enlace del logo.
- `ocultar-login` — atributo booleano. Si está presente, oculta el link "Admin Login" del navbar.

Inyecta el HTML del header con `this.innerHTML`. El enlace `#link-carrito` es actualizado dinámicamente por `actualizarContadorCarrito()` desde `06-carrito.js`.

**Uso en HTML:**
```html
<!-- Con login visible -->
<nav-bar titulo="PITLANE STORE" link-volver="01-index.html"></nav-bar>

<!-- Sin link de login -->
<nav-bar titulo="⬅ Volver" link-volver="01-index.html" ocultar-login></nav-bar>
```

---

#### `js/components/product-card.js` — Componente ProductCard

Web Component personalizado registrado como `<product-card>`. Hereda de `HTMLElement`.

**`connectedCallback()`**
Lee cuatro atributos: `id-prod`, `nombre`, `precio` e `imagen`. Inyecta el HTML de la tarjeta con `this.innerHTML`, incluyendo:

- La imagen del producto con clase `.card-img`.
- El nombre con `<h3>`.
- El precio con clase `.precio`.
- Un enlace "Ver Detalle" que apunta a `02-detalle.html?id={id}`.
- Un botón "Al Carrito" con clase `.btn-agregar-carrito` y `data-id="{id}"`. Este `data-id` es capturado por la delegación de eventos en `01-app.js`.

**Uso en JS:**
```javascript
const tarjeta = document.createElement("product-card");
tarjeta.setAttribute("id-prod", producto.id);
tarjeta.setAttribute("nombre", producto.nombre);
tarjeta.setAttribute("precio", producto.precio);
tarjeta.setAttribute("imagen", producto.imagen);
grid.appendChild(tarjeta);
```

---

## Credenciales de Acceso Admin

```
Email:    fcaguileraj7@gmail.com
Password: 123456
```

---

## Convención de Commits

El proyecto sigue **Conventional Commits**:

```
feat(scope):     nueva funcionalidad
fix(scope):      corrección de bug
style(scope):    cambios visuales / CSS
refactor(scope): reorganización de código
docs:            cambios en documentación
chore:           configuración y estructura
```
