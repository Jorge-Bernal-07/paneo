// colaboradores.js · Lista de colaboradores con su número de artículos de ejemplo
$("#lista-colaboradores").innerHTML = COLABORADORES.filter(c => !c.oculto).map(c => {
  const n = ARTICULOS.filter(a => [].concat(a.autor).includes(c.id)).length;
  const iniciales = c.nombre.split(" ").map(p => p[0]).join("");
  return `<article class="perfil">
    <div class="avatar" aria-hidden="true">${iniciales}</div>
    <h3>${c.nombre}</h3>
    <p class="meta">${c.rol}</p>
    ${n ? `<p class="meta">${n} ${n === 1 ? "artículo" : "artículos"} publicados</p>` : ""}
  </article>`;
}).join("");
