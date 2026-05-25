// js/01-app.js

// Importamos la función desde nuestro módulo de base de datos
import { inicializarDB } from "./04-db.js";

// El evento DOMContentLoaded asegura que el HTML cargó completamente antes de ejecutar el JS
document.addEventListener("DOMContentLoaded", () => {
  inicializarDB();
});
