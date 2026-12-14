# WIREFRAMES
https://www.figma.com/make/MXjm1Jqj6SYpu6yoPnPtep/Tienda-Ecommerce?fullscreen=1&t=7oEtV9t16IthUwrc-1&code-node-id=0-9

# 🏁 DRS-STORE — Merch Oficial Fórmula 1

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
- [Credenciales de Acceso](#credenciales-de-acceso-admin)
- [Convención de Commits](#convención-de-commits)

---

## Descripción General

DRS-STORE es una **Single Page Application (SPA)** construida con **Vanilla JavaScript** sin frameworks ni librerías externas. La aplicación tiene dos roles diferenciados:

- **Cliente:** puede navegar el catálogo, filtrar productos por equipo o nombre, ver el detalle de cada producto, agregar artículos al carrito y finalizar una compra desde un **modal** ingresando sus datos de envío.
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
├── 01-index.html          # Página principal — catálogo de productos + modal carrito
├── 02-detalle.html        # Detalle de un producto individual + modal carrito
├── 03-login.html          # Login del administrador
├── 04-admin.html          # Dashboard de administración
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
    ├── 06-carrito.js      # Módulo del carrito y modal de compra (compartido)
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
  { "email": "admin@mail.com", "password": "123456", "rol": "admin" }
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
    ├── Ver producto → 02-detalle.html
    │       └── Botón "🛒 Carrito" → abre modal carrito
    │
    ├── Botón "Al Carrito" (card) → agrega producto → contador navbar se actualiza
    │
    └── Botón "🛒 Carrito (N)" en navbar → abre modal carrito
            ├── Ver items, cambiar cantidades, eliminar items
            ├── Botón "Comprar" → despliega formulario de envío dentro del modal
            └── "Finalizar Compra" → guarda pedido → vacía carrito → cierra modal

03-login.html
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
- Una sección de **filtros** con un input de búsqueda (`id="buscar-producto"`) y un select de categorías (`id="filtro-categoria"`).
- Una sección `id="grid-productos"` donde `01-app.js` inyecta dinámicamente los Web Components `<product-card>`.
- El **modal del carrito** (`id="modal-carrito"`) al final del body, compartido con `02-detalle.html`.
- Un `<footer>` con el nombre de la marca y links de redes sociales.

---

#### `02-detalle.html` — Detalle del Producto

Página que muestra la información completa de un producto. Contiene:

- El Web Component `<nav-bar>` con el atributo `ocultar-login`.
- Un `<main id="contenedor-detalle">` donde `05-detalle.js` inyecta todo el HTML del producto dinámicamente.
- El **modal del carrito** (`id="modal-carrito"`) al final del body, idéntico al de `01-index.html`.
- El ID del producto se obtiene desde la URL mediante `?id=XXXX` (query string).

---

#### `03-login.html` — Login Administrativo

Formulario de acceso al panel de administración. Contiene:

- Un `<form id="login-form">` con inputs `id="email"` e `id="password"`.
- Un párrafo `id="error-message"` oculto por defecto que se muestra si las credenciales son incorrectas.
- Un enlace `← Volver a la tienda` que redirige a `01-index.html`.

---

#### `04-admin.html` — Panel de Administración

Dashboard del administrador. Contiene:

- Un `<header class="admin-header">` con el título y el botón `id="btn-logout"`.
- Un `<nav class="admin-menu">` con tres botones: `id="tab-categorias"`, `id="tab-productos"` e `id="tab-pedidos"`.
- Un `<main id="admin-content">` que actúa como contenedor dinámico. `02-admin.js` reemplaza su `innerHTML` completo cada vez que se cambia de módulo.

---

### CSS

---

#### `css/01-styles.css` — Estilos Globales

Archivo único de estilos para todo el proyecto con la paleta oficial de Fórmula 1.

**Variables CSS:**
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
- `TABLA` — `.table` para tablas del admin
- `LOGIN` — `.login-container` con borde superior rojo
- `MODAL CARRITO` — `#modal-carrito`, `.modal-carrito-box`, `.modal-carrito-item`, `.modal-carrito-total`, `.modal-carrito-empty`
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
Verifica si cada colección existe en `localStorage` y la crea si no. Crea el usuario administrador por defecto con `admin@mail.com`.

**`obtenerDatos(clave)`**
Lee el valor de `localStorage`, lo parsea con `JSON.parse()` y lo retorna como array. Si no existe, retorna `[]`.

**`guardarDatos(clave, datos)`**
Serializa el array con `JSON.stringify()` y lo guarda en `localStorage`.

---

#### `js/01-app.js` — Tienda Principal

Controla toda la lógica de `01-index.html`.

**Inicialización (`DOMContentLoaded`):**
1. Llama a `inicializarDB()`.
2. Llama a `cargarFiltroCategorias()` para poblar el `<select>`.
3. Llama a `renderizarProductos()` para pintar el catálogo inicial.
4. Registra listeners en el input de búsqueda y el select de categorías.
5. Llama a `inicializarCarrito()` que también registra los eventos del modal.
6. Registra delegación de eventos en `#grid-productos` para capturar clics en `.btn-agregar-carrito`.

**`cargarFiltroCategorias()`**
Lee las categorías del localStorage y crea un `<option>` por cada una en el `<select id="filtro-categoria">`.

**`renderizarProductos()`**
Filtra el array de productos con `.filter()` aplicando búsqueda por nombre y categoría simultáneamente. Crea un Web Component `<product-card>` por cada producto filtrado.

---

#### `js/03-auth.js` — Autenticación

Controla el formulario de login de `03-login.html`. Escucha el evento `submit`, compara las credenciales contra `localStorage` con `.find()` y redirige al admin o muestra el error.

---

#### `js/02-admin.js` — Panel de Administración

Módulo más extenso del proyecto. Controla toda la lógica de `04-admin.html`.

**Protección de ruta:** verifica `sesionActiva` en localStorage al cargar. Si no existe, redirige al login.

**Cierre de sesión:** elimina `sesionActiva` y redirige al login.

**Navegación por tabs:** cada tab reemplaza completamente el `innerHTML` de `#admin-content` con el HTML del módulo correspondiente.

**Módulo de Categorías:**
- `renderModuloCategorias()` — inyecta tabla y modal en el DOM.
- `activarLogicaCategorias()` — gestiona creación y edición con la variable `categoriaIdEditando`. Usa `.map()` para editar y `.push()` para crear.
- `listarCategorias()` — renderiza filas con botones de editar (`.btn-editar-cat`) y eliminar (`.btn-eliminar-cat`) con `data-id`.

**Módulo de Productos:**
Misma arquitectura que categorías. Agrega `cargarSelectCategorias()` que puebla el `<select>` del formulario con las categorías existentes.

**Módulo de Pedidos:**
- `listarPedidos()` — ordena con `.sort()` de más reciente a más antiguo. Renderiza badge de estado (`.badge-pendiente` o `.badge-despachado`).
- `mostrarDetallePedido(id)` — llena el modal con datos del cliente y productos. Configura el botón `#btn-despachar-pedido`: actualiza `status: 'despachado'` con `.map()` y refresca la tabla.
- Delegación de eventos captura `.btn-ver-detalle` y `.btn-eliminar-pedido`.

---

#### `js/05-detalle.js` — Detalle del Producto

Controla `02-detalle.html`. Lee el parámetro `id` de la URL con `URLSearchParams`, busca el producto con `.find()` y renderiza el HTML en `#contenedor-detalle`. Si no hay ID o el producto no existe, redirige al inicio.

---

#### `js/06-carrito.js` — Módulo del Carrito y Modal

Módulo compartido importado por `01-app.js` y `05-detalle.js`. Gestiona tanto la lógica del carrito como el modal completo de compra.

**Funciones exportadas:**

**`inicializarCarrito()`**
Crea el array vacío del carrito en localStorage si no existe, actualiza el contador y registra todos los eventos del modal con `_registrarEventosModal()`.

**`agregarAlCarrito(idProducto, cantidad)`**
Busca el producto, verifica si ya existe en el carrito con `.findIndex()`. Si existe incrementa la cantidad; si no, lo agrega con spread operator `{ ...producto, cantidad }`.

**`actualizarContadorCarrito()`**
Suma todas las cantidades con `.reduce()` y actualiza el texto de `#link-carrito`.

**`abrirModalCarrito()`**
Llama a `_renderizarModalCarrito()` y agrega la clase `.abierto` al `#modal-carrito`.

**Funciones privadas:**

**`_cerrarModalCarrito()`**
Remueve la clase `.abierto` del modal.

**`_registrarEventosModal()`**
Registra tres listeners globales en `document`:
- `click` — abre el modal al hacer clic en `#link-carrito`, cierra al hacer clic en `#btn-cerrar-carrito` o en el fondo `#modal-carrito`, elimina items con `.btn-eliminar-item-modal`.
- `change` — actualiza cantidades con `.input-cantidad-modal` usando `.map()`.
- `submit` — captura `#form-modal-compra` y llama a `_procesarCompraModal()`.

**`_renderizarModalCarrito()`**
Lee el carrito del localStorage. Si está vacío muestra el estado vacío. Si tiene productos, genera el HTML de cada item con imagen miniatura, nombre, precio, input de cantidad y botón eliminar. Muestra el total calculado y el botón "Comprar". Al hacer clic en "Comprar" despliega el formulario de envío dentro del mismo modal.

**`_procesarCompraModal()`**
Recopila los datos del cliente desde los inputs. Calcula el total con `.reduce()`. Construye el objeto `nuevoPedido` con `id: Date.now()`, fecha ISO, datos del cliente, productos y total. Guarda el pedido, vacía el carrito, actualiza el contador y cierra el modal.

---

### JavaScript — Web Components

---

#### `js/components/nav-bar.js` — Componente NavBar

Web Component registrado como `<nav-bar>`. Lee tres atributos:
- `titulo` — texto del logo.
- `link-volver` — href del enlace del logo.
- `ocultar-login` — booleano. Si está presente, oculta el link "Admin Login".

El enlace `#link-carrito` es interceptado por `06-carrito.js` para abrir el modal en lugar de navegar.

**Uso:**
```html
<nav-bar titulo="DRS-STORE" link-volver="01-index.html"></nav-bar>
<nav-bar titulo="⬅ Volver" link-volver="01-index.html" ocultar-login></nav-bar>
```

---

#### `js/components/product-card.js` — Componente ProductCard

Web Component registrado como `<product-card>`. Lee cuatro atributos: `id-prod`, `nombre`, `precio` e `imagen`. Genera la tarjeta con imagen, nombre, precio, enlace "Ver Detalle" y botón "Al Carrito" con `data-id` capturado por delegación de eventos en `01-app.js`.

**Uso:**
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
Email:    admin@mail.com
Password: 123456
```

---

## Preparación para el Test

### Conceptos JavaScript que debes dominar

Estos son los métodos de array y conceptos que aparecen en el proyecto. El profesor puede pedirte que los uses o modifiques:

| Método / Concepto | Dónde se usa en el proyecto | Qué hace |
|---|---|---|
| `array.filter()` | Filtrar productos, eliminar items del carrito, eliminar pedidos | Devuelve nuevo array con elementos que pasan la condición |
| `array.find()` | Buscar producto por id, buscar usuario en login | Devuelve el primer elemento que cumple la condición o `undefined` |
| `array.findIndex()` | Verificar si un producto ya está en el carrito | Como `find()` pero devuelve el índice (-1 si no existe) |
| `array.map()` | Editar categorías, editar productos, despachar pedidos, cambiar cantidades | Devuelve nuevo array transformando cada elemento |
| `array.forEach()` | Renderizar listas, crear `<option>` en selects | Itera sin devolver nada |
| `array.push()` | Crear categoría, crear producto, guardar pedido | Agrega elemento al final del array |
| `array.sort()` | Ordenar pedidos por fecha | Ordena el array in-place |
| `array.reduce()` | Calcular total del carrito, contar items | Acumula un valor recorriendo el array |
| `array.map().join("")` | Generar HTML de items del carrito | Convierte array en string HTML |
| Spread operator `{...obj}` | Editar sin mutar el original, agregar al carrito | Copia propiedades de un objeto |
| `Date.now()` | Generar IDs únicos | Timestamp en milisegundos |
| `new Date().toISOString()` | Fecha del pedido | Formato estándar de fecha |
| `URLSearchParams` | Leer `?id=` de la URL en detalle | Parsea los parámetros de la URL |
| Delegación de eventos | Botones en tablas y grid de productos | Un listener en el padre captura eventos de hijos dinámicos |
| `e.preventDefault()` | Forms y enlaces del carrito | Cancela el comportamiento nativo del navegador |
| `localStorage` | Todo el proyecto | Persistencia de datos en el navegador |
| `JSON.stringify / parse` | `guardarDatos` / `obtenerDatos` | Serializar y deserializar objetos JS |
| Módulos ES6 `import/export` | Todos los archivos JS | Separar código en archivos reutilizables |
| Web Components | `nav-bar`, `product-card` | Etiquetas HTML personalizadas con lógica propia |
| Template literals `` ` ` `` | Generación de HTML dinámico | Strings multilínea con interpolación `${}` |

---

### Posibles ejercicios del test

El profesor suele pedir agregar o modificar una funcionalidad. Estos son ejercicios acordes a 2h 30m de trabajo:

---

#### Ejercicio tipo A — Ordenar productos por precio

**Enunciado probable:** *"Agrega un select que permita ordenar los productos de menor a mayor precio y de mayor a menor."*

Dónde tocar: `01-index.html` (agregar el `<select>`) y `01-app.js` (modificar `renderizarProductos`).

```javascript
// En renderizarProductos(), después del filter, agregar:
const orden = document.getElementById("ordenar-precio").value;
if (orden === "asc")  productosFiltrados.sort((a, b) => a.precio - b.precio);
if (orden === "desc") productosFiltrados.sort((a, b) => b.precio - a.precio);
```

---

#### Ejercicio tipo B — Contador de pedidos pendientes en el tab

**Enunciado probable:** *"Muestra cuántos pedidos están pendientes en el botón del tab de pedidos."*

Dónde tocar: `02-admin.js`, en `listarPedidos()` o al cargar el módulo.

```javascript
// Al final de listarPedidos(), agregar:
const pendientes = pedidos.filter(p => p.status === 'pendiente').length;
document.getElementById('tab-pedidos').textContent = `Pedidos (${pendientes} pendientes)`;
```

---

#### Ejercicio tipo C — Campo "stock" en productos

**Enunciado probable:** *"Agrega un campo de stock a los productos. El botón 'Al Carrito' debe deshabilitarse si el stock es 0."*

Dónde tocar: `04-db.js` (agregar `stock` a los datos semilla), `02-admin.js` (agregar input en el form de productos), `js/components/product-card.js` (deshabilitar botón si stock es 0).

```javascript
// En product-card.js, leer el atributo y condicionar el botón:
const stock = Number(this.getAttribute("stock"));
const botonCarrito = stock > 0
  ? `<button class="btn btn-warning btn-agregar-carrito" data-id="${id}">Al Carrito</button>`
  : `<button class="btn" disabled>Sin Stock</button>`;
```

---

#### Ejercicio tipo D — Vaciar carrito completo

**Enunciado probable:** *"Agrega un botón 'Vaciar Carrito' en el modal que elimine todos los productos de una vez."*

Dónde tocar: `06-carrito.js`, en `_renderizarModalCarrito()`, agregar el botón y su lógica.

```javascript
// Agregar botón en el HTML del modal (en _renderizarModalCarrito):
// <button id="btn-vaciar-carrito">Vaciar Carrito</button>

// Agregar listener después de renderizar:
document.getElementById("btn-vaciar-carrito").addEventListener("click", () => {
  guardarDatos("carrito", []);   // Reemplaza el carrito con array vacío
  actualizarContadorCarrito();
  _renderizarModalCarrito();     // Re-renderiza para mostrar estado vacío
});
```

---

#### Ejercicio tipo E — Mostrar descripción en la card

**Enunciado probable:** *"Agrega la descripción del producto en la tarjeta del catálogo."*

Dónde tocar: `js/components/product-card.js` (agregar atributo y mostrarlo) y `01-app.js` (pasar el atributo al crear la tarjeta).

```javascript
// En product-card.js, leer el nuevo atributo:
const descripcion = this.getAttribute("descripcion");
// Y agregarlo al HTML de la card:
// <p style="font-size: 0.85rem; color: #aaa;">${descripcion}</p>

// En 01-app.js, pasarlo al crear la tarjeta:
tarjeta.setAttribute("descripcion", prod.descripcion);
```

---

### Tips para el test

- **Siempre empieza por el HTML**: identifica qué elemento nuevo necesitas (input, botón, select) y dónde va en el DOM.
- **Sigue el patrón del proyecto**: leer con `obtenerDatos()` → modificar en memoria → guardar con `guardarDatos()` → re-renderizar.
- **Delegación de eventos**: si el elemento se crea dinámicamente, el listener va en el padre, no en el elemento mismo.
- **`innerHTML = ""`** antes de re-renderizar para evitar duplicados.
- Si el profesor pide un nuevo campo en productos, recuerda agregarlo en: el form del admin, el objeto que se guarda, y el lugar donde se muestra.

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
