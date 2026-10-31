// portada.js · Destacado, tarjetas, buscador y filtros

let categoriaActiva = new URLSearchParams(location.search).get("cat") || "Todas";

// 1) Artículo destacado
const dest = ARTICULOS.find(a => a.destacado);
$("#destacado").innerHTML = `
  <div class="destacado-texto">
    <p class="meta"><a class="etiqueta" href="articulos.html?cat=${encodeURIComponent(dest.categoria)}#articulos">${dest.categoria}</a> Destacado</p>
    <h1><a href="articulo.html?id=${dest.id}">${dest.titulo}</a></h1>
    <p class="entradilla">${dest.resumen}</p>
    <p class="meta">${autorDe(dest).nombre} · ${SITIO.edicion}</p>
    <a class="boton" href="articulo.html?id=${dest.id}">Leer artículo</a>
  </div>
  <a href="articulo.html?id=${dest.id}">${imagenDemo(dest)}</a>`;

// 2) Botones de categoría
function dibujarFiltros() {
  $("#filtros").innerHTML = ["Todas", ...CATEGORIAS].map(c =>
    `<button class="chip ${c === categoriaActiva ? "activo" : ""}" data-cat="${c}" aria-pressed="${c === categoriaActiva}">${c}</button>`
  ).join("");
}
$("#filtros").addEventListener("click", e => {
  if (e.target.dataset.cat) { categoriaActiva = e.target.dataset.cat; dibujarFiltros(); dibujarTarjetas(); }
});

// 3) Tarjetas filtradas por categoría y por texto
function dibujarTarjetas() {
  const q = $("#buscador").value.trim().toLowerCase();
  const lista = ARTICULOS.filter(a => {
    const okCat = categoriaActiva === "Todas" || a.categoria === categoriaActiva;
    const texto = (a.titulo + " " + a.resumen + " " + autorDe(a).nombre + " " + a.categoria).toLowerCase();
    return okCat && texto.includes(q);
  });
  $("#rejilla").innerHTML = lista.map(tarjeta).join("");
  $("#vacio").hidden = lista.length > 0;
  $("#contador").textContent = lista.length + (lista.length === 1 ? " artículo" : " artículos");
}
$("#buscador").addEventListener("input", dibujarTarjetas);

dibujarFiltros();
dibujarTarjetas();
