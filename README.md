# DRS Store

Tienda académica de ropa y accesorios inspirados en la Fórmula 1. Construida con HTML, CSS, JavaScript y Web Components. Los seis artículos de muestra utilizan imágenes ilustrativas generadas con IA en una sola lámina local. No hay afiliación oficial con los equipos.

![Vista del catálogo](docs/catalogo.png)

## Ejecutar

Desde la raíz del repositorio, con Python 3 instalado:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Abre [la tienda local](http://127.0.0.1:8000/). También puedes usar Live Server. Los módulos ES requieren un servidor HTTP. El enlace anterior a 01-index.html redirige al catálogo.

## Probar el flujo

1. Busca un equipo, filtra y abre la ficha de un producto.
2. Añade productos, cambia cantidades y recarga para comprobar la persistencia.
3. Continúa el pedido con datos ficticios. El total se calcula en COP.
4. En Admin entra con `admin@mail.com` y `123456` en el mismo navegador y origen.
5. En Pedidos abre el más reciente y despáchalo. Comprueba el registro en Ventas.
6. En Categorías y Productos puedes crear, editar y eliminar registros. Reasigna los productos antes de borrar una categoría.

## Alcance

Es una simulación local sin backend, pagos ni envíos. La sesión de demostración usa sessionStorage. Los datos del catálogo, carrito, pedidos y ventas se guardan en localStorage del navegador y no se sincronizan. Las credenciales de práctica son públicas, no protegen datos reales. Usa únicamente datos ficticios.

La lámina img/catalogo.png está organizada en tres columnas y dos filas. Las referencias locales terminan en #0 a #5. Para nuevos artículos también se admiten URL de imágenes HTTPS.

[Wireframes](https://www.figma.com/make/MXjm1Jqj6SYpu6yoPnPtep/Tienda-Ecommerce?fullscreen=1&t=7oEtV9t16IthUwrc-1&code-node-id=0-9) · [Rúbrica](RUBRICA.md) · [Documentación de la versión inicial](docs/version-inicial.md)
