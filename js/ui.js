export const pesos = n => "$" + Number(n).toLocaleString("es-CO");
export function escapar(texto) {
  const el = document.createElement("span");
  el.textContent = texto;
  return el.innerHTML.replaceAll('"',"&quot;");
}

// El catálogo local comparte una imagen de tres columnas por dos filas.
export function foto(p) {
  const local = /^img\/catalogo\.png#([0-5])$/.exec(p.imagen);
  const nombre = escapar(p.nombre);
  if(local) {
    const i = Number(local[1]);
    return `<span role="img" aria-label="${nombre}" class="foto" style="background-position:${i%3*50}% ${Math.floor(i/3)*100}%"></span>`;
  }
  return `<img class="foto" src="${escapar(p.imagen)}" alt="${nombre}" referrerpolicy="no-referrer">`;
}
