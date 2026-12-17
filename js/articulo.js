// articulo.js · Muestra el artículo indicado en la URL: articulo.html?id=...

const id = new URLSearchParams(location.search).get("id");
const art = ARTICULOS.find(a => a.id === id);

// Con texto: imagen + párrafos. Sin texto: páginas originales como imagen (provisional)
function cuerpoHtml(a) {
  if (a.cuerpo) {
    const txt = a.cuerpo.map(p => p.startsWith("## ") ? `<h2>${p.slice(3)}</h2>` : `<p>${p}</p>`).join("");
    const p1 = a.paginas[0].match(/p-(\d+)/)[1];
    return imagenDemo(a) + `<div class="cuerpo">${txt}</div>` +
      `<p class="meta"><a href="index.html#e${a.edicion}-p${Number(p1)}">Ver estas páginas en la revista</a></p>`;
  }
  return `<p class="aviso">Texto pendiente de transcripción: se muestran las páginas originales de la revista.</p>` +
    a.paginas.map(src => `<img class="pagina" src="${src}" alt="Página de la revista: ${a.titulo}" loading="lazy">`).join("");
}

if (!art) {
  $("#articulo").innerHTML = `<h1>Artículo no encontrado</h1><p><a href="index.html">Volver a la portada</a></p>`;
  $("#relacionados").hidden = true;
} else {
  document.title = art.titulo + " · " + SITIO.nombre;
  const autor = autorDe(art);
  $("#articulo").innerHTML = `
    <p class="meta"><a class="etiqueta" href="articulos.html?cat=${encodeURIComponent(art.categoria)}#articulos">${art.categoria}</a></p>
    <h1>${art.titulo}</h1>
    <p class="entradilla">${art.resumen}</p>
    <p class="meta">Por ${autor.nombre} · ${etiquetaEd(art)}</p>
    ${cuerpoHtml(art)}`;

  const rel = ARTICULOS.filter(a => a.id !== art.id && a.categoria === art.categoria).slice(0, 3);
  const extra = ARTICULOS.filter(a => a.id !== art.id && !rel.includes(a)).slice(0, 3 - rel.length);
  $("#relacionados").innerHTML = `<h2>Sigue leyendo</h2><div class="rejilla">${[...rel, ...extra].map(tarjeta).join("")}</div>`;
}
