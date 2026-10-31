// lector.js · Lector de la revista: pasar páginas, índice y ampliar
// Idea clave: "vistas" es la lista de lo que se ve en pantalla.
//   Computadora (pantalla ancha): portada sola, luego parejas [2,3] [4,5]... como una revista abierta.
//   Teléfono: una página por vista.

const TOTAL = 24;                                        // número de páginas de la revista
const ruta = n => "img/paginas/p-" + String(n).padStart(2, "0") + ".jpg";
const $ = s => document.querySelector(s);

let vistas = [];                                         // ej.: [[1],[2,3],[4,5],...]
let vista = 0;                                           // posición actual dentro de "vistas"
let doble = false;                                       // ¿mostrando dos páginas?
let paginaActual = Number((location.hash.match(/p(\d+)/) || [])[1]) || 1;

function calcularVistas() {
  doble = innerWidth >= 900 && innerWidth > innerHeight;
  vistas = [];
  if (doble) {
    vistas.push([1]);
    for (let n = 2; n <= TOTAL; n += 2) vistas.push(n + 1 <= TOTAL ? [n, n + 1] : [n]);
  } else {
    for (let n = 1; n <= TOTAL; n++) vistas.push([n]);
  }
  vista = Math.max(0, vistas.findIndex(v => v.includes(paginaActual)));
}

function dibujar(dir) {
  const v = vistas[vista];
  paginaActual = v[0];
  const libro = $("#libro");
  libro.className = "libro" + (doble ? " doble" : "") + (dir ? " " + dir : "");
  libro.innerHTML = v.map(n => `<img src="${ruta(n)}" alt="Página ${n} de la revista Paneo">`).join("");

  $("#posicion").textContent = v.length === 2 ? `Páginas ${v[0]}–${v[1]} de ${TOTAL}` : `Página ${v[0]} de ${TOTAL}`;
  $("#deslizador").max = vistas.length;
  $("#deslizador").value = vista + 1;
  $("#ant").disabled = vista === 0;
  $("#sig").disabled = vista === vistas.length - 1;
  history.replaceState(null, "", "#p" + v[0]);

  // Precargar las vistas vecinas para que pasen sin espera
  [vista - 1, vista + 1].forEach(i => (vistas[i] || []).forEach(n => { new Image().src = ruta(n); }));
}

function irA(i, dir) {
  if (i < 0 || i >= vistas.length) return;
  dir = dir || (i > vista ? "sig" : "ant");
  vista = i;
  dibujar(dir);
}
const siguiente = () => irA(vista + 1, "sig");
const anterior = () => irA(vista - 1, "ant");
function irAPagina(n) { irA(vistas.findIndex(v => v.includes(n))); }

// Botones, deslizador y teclado
$("#sig").onclick = siguiente;
$("#ant").onclick = anterior;
$("#deslizador").oninput = e => irA(Number(e.target.value) - 1);
document.addEventListener("keydown", e => {
  if (e.key === "ArrowRight") siguiente();
  if (e.key === "ArrowLeft") anterior();
  if (e.key === "Home") irA(0);
  if (e.key === "End") irA(vistas.length - 1);
  if (e.key === "Escape") { $("#indice").hidden = true; $("#ampliado").hidden = true; }
});

// Deslizar el dedo en el teléfono
let x0 = null;
$("#libro").addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
$("#libro").addEventListener("touchend", e => {
  if (x0 === null) return;
  const dx = e.changedTouches[0].clientX - x0;
  if (Math.abs(dx) > 50) (dx < 0 ? siguiente : anterior)();
  x0 = null;
});

// Índice: portada, artículos (de js/datos.js) y otras páginas
function nombreAutores(a) {
  return [].concat(a.autor).map(id => COLABORADORES.find(c => c.id === id).nombre).join(" y ");
}
const entradas = [
  { t: "Portada", p: 1 }, { t: "Índice y créditos", p: 2 }, { t: "Pausa publicitaria", p: 19 },
  ...ARTICULOS.map(a => ({
    t: a.titulo, p: Number(a.paginas[0].match(/p-(\d+)/)[1]),
    pf: Number(a.paginas[a.paginas.length - 1].match(/p-(\d+)/)[1]), autor: nombreAutores(a)
  }))
].sort((a, b) => a.p - b.p);

$("#lista-indice").innerHTML = entradas.map(e => `<li><button data-p="${e.p}">${e.t}
  <small>${e.pf && e.pf !== e.p ? `Páginas ${e.p}–${e.pf}` : `Página ${e.p}`}${e.autor ? " · " + e.autor : ""}</small></button></li>`).join("");
$("#lista-indice").onclick = e => {
  const b = e.target.closest("button");
  if (b) { irAPagina(Number(b.dataset.p)); $("#indice").hidden = true; }
};
$("#btn-indice").onclick = () => { $("#indice").hidden = !$("#indice").hidden; };
$("#cerrar-indice").onclick = () => { $("#indice").hidden = true; };

// Ampliar: abre las páginas actuales a todo el ancho (en el teléfono se puede hacer zoom con los dedos)
$("#btn-ampliar").onclick = () => {
  $("#contenido-ampliado").innerHTML = vistas[vista].map(n => `<img src="${ruta(n)}" alt="Página ${n} ampliada">`).join("");
  $("#ampliado").hidden = false;
};
$("#cerrar-ampliado").onclick = () => { $("#ampliado").hidden = true; };

// Pantalla completa (si el navegador la permite)
$("#btn-pantalla").onclick = () => {
  if (document.fullscreenElement) document.exitFullscreen();
  else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen();
};

// Si cambia el tamaño de la ventana (ej.: girar el teléfono), recalcular las vistas
let ultimoDoble = null;
addEventListener("resize", () => {
  const nuevo = innerWidth >= 900 && innerWidth > innerHeight;
  if (nuevo !== ultimoDoble) { ultimoDoble = nuevo; calcularVistas(); dibujar(); }
});

calcularVistas();
ultimoDoble = doble;
dibujar();
