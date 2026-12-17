# Paneo · Edición 01

Sitio estático (HTML, CSS y JavaScript, sin servidor) con las ediciones de la revista Paneo.

## Ver el sitio en tu computadora
1. Abre esta carpeta en Visual Studio Code y confía en ella ("Trust").
2. Instala la extensión **Live Server** y pulsa **Go Live**, o haz doble clic en `index.html`.

## Páginas
- `index.html` lector de la revista (pasar páginas, índice, ampliar)
- `articulos.html` artículos en texto, con buscador y filtros
- `articulo.html` lectura de un artículo
- `colaboradores.html` equipo
- `acerca.html` información de la revista

## Dónde editar
- `js/datos.js`: nombre, lema, categorías, colaboradores y textos de los artículos.
- `css/estilos.css` y `css/lector.css`: colores y tipografía.
- `img/paginas/` (Edición 01) e `img/ed2/` (Edición 02): las páginas de cada revista como imagen. `img/logo.png` y `img/favicon.png`: logo.

## Publicar en GitHub Pages
1. Crea un repositorio público en github.com (por ejemplo `paneo`).
2. Entra al repositorio: **Add file > Upload files** y arrastra el contenido de esta carpeta (con `index.html` en la raíz). **Commit changes**.
3. **Settings > Pages**: en "Branch" elige `main` y `/ (root)`. **Save**.
4. En uno o dos minutos aparece la dirección, parecida a `https://usuario.github.io/paneo/`.

## Añadir una edición nueva
1. Crea una carpeta `img/ed3/` con las páginas como `p-01.jpg`, `p-02.jpg`... (unos 1000 px de ancho).
2. En `js/datos.js`, añade la edición a `EDICIONES` (nombre, carpeta, total de páginas y páginas fijas del índice).
3. Añade sus artículos a `ARTICULOS` con `edicion: 3` y un `pag3(...)` como los de la Edición 02 (copia la línea `pag2` y cambia la carpeta).
4. Para poner el texto de un artículo, añade `cuerpo: [...]`; mientras no lo tenga, se muestran sus páginas como imagen.

## No incluye (todavía)
Registro de usuarios, comentarios, envío de artículos y panel de administración: requieren un servidor.
