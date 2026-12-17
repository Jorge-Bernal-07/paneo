// comun.js · Funciones compartidas por todas las páginas

const $ = (selector) => document.querySelector(selector);

// Evita que texto con símbolos raros rompa el HTML (útil cuando haya comentarios reales)
function esc(t) {
  return String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function fechaLarga(iso) {
  return new Date(iso + "T12:00:00").toLocaleDateString("es", { day: "numeric", month: "long", year: "numeric" });
}
// Un artículo puede tener uno o varios autores
function autorDe(art) {
  const ids = [].concat(art.autor);
  return { nombre: ids.map(i => COLABORADORES.find(c => c.id === i).nombre).join(" y ") };
}
function etiquetaEd(a) { return EDICIONES.find(e => e.id === a.edicion).nombre; }
function claseCat(nombre) { return "cat-" + CATEGORIAS.indexOf(nombre); }

// "Imagen" de demostración: un bloque de color por categoría (sin archivos externos)
function imagenDemo(art) {
  return `<img class="img" src="${art.paginas[0]}" alt="Portada del artículo: ${art.titulo}" loading="lazy">`;
}

// Tarjeta de artículo (se reutiliza en portada y en "sigue leyendo")
function tarjeta(art) {
  return `<article class="tarjeta">
    <a href="articulo.html?id=${art.id}">${imagenDemo(art)}</a>
    <p class="meta"><a class="etiqueta" href="articulos.html?cat=${encodeURIComponent(art.categoria)}#articulos">${art.categoria}</a></p>
    <h3><a href="articulo.html?id=${art.id}">${art.titulo}</a></h3>
    <p>${art.resumen}</p>
    <p class="meta">${autorDe(art).nombre} · ${etiquetaEd(art)}</p>
  </article>`;
}

// Cabecera y pie, escritos una sola vez
$("#cabecera").innerHTML = `
  <header class="cabecera">
    <div class="contenedor fila">
      <a class="logo" href="index.html" aria-label="${SITIO.nombre}, inicio"><img src="img/logo.png" alt="${SITIO.nombre}"><small>${SITIO.lema}</small></a>
      <nav class="menu" aria-label="Principal">
        <a href="index.html">Revista</a>
        <a href="articulos.html">Artículos</a>
        <a href="colaboradores.html">Colaboradores</a>
        <a href="acerca.html">Acerca de</a>
      </nav>
    </div>
  </header>`;
$("#pie").innerHTML = `
  <footer class="pie"><div class="contenedor">
    <strong>${SITIO.nombre}</strong>
    <p>Los artículos expresan la opinión de sus autores. · <a href="acerca.html">Acerca de</a> · <a href="https://www.instagram.com/accionjuvenilaguascalientes/" target="_blank" rel="noopener">Instagram</a></p>
  </div></footer>`;
