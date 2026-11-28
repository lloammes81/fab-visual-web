# Página web de Fab-Visual

Sitio estático (HTML + CSS + JavaScript, sin servidor), en español e inglés (botón ES/EN arriba).
Para verla, abra `index.html` con doble clic.

## Archivos
- `index.html`: página principal.
- `dumptrack-pro.html`: página propia de DumpTrack Pro (ayuda a aparecer en Google).
- `guia-pago-choferes.html`, `guia-contador.html`: guías.
- `privacidad.html`: política de privacidad.
- `assets/config.js`: **AJUSTES** (WhatsApp, formulario, precio, video, capturas, testimonios, estadísticas). Se editan desde **DumpTrack Pro Admin → Sitio web**: al guardar, la consola sube el cambio a GitHub y la página se actualiza en 1–2 minutos. Si vas a editar archivos a mano en esta carpeta, corre antes `git pull` para traer lo que cambió la consola.
- `assets/estilo.css`: el diseño de todas las páginas.
- `assets/sitio.js`: el funcionamiento (idioma, menú, formulario, calculadora…). No hace falta tocarlo.
- `assets/compartir.png`: la imagen que sale al compartir el enlace por WhatsApp o Facebook.
- `sitemap.xml`, `robots.txt`: para Google.

## Activar lo que falta (todo en `assets/config.js`)
Lo que esté vacío no se muestra en la página. Al llenarlo, aparece solo.

| Qué | Qué poner |
|---|---|
| Botón de WhatsApp | `whatsapp: '1XXXXXXXXXX'` (código de país + número) |
| Formulario directo | Ya está activo: los mensajes llegan a DumpTrack Pro Admin → **Mensajes web** y te avisan por correo (función `contactoWeb` de Firebase). Máximo 5 mensajes por hora por visitante. |
| Descarga del programa | El botón "Descargar para Windows" baja `DumpTrack-Pro-Setup.exe` del último lanzamiento de GitHub (lloammes81/dumptrack-pro). **Cada lanzamiento nuevo debe llevar ese archivo adjunto**, o el link deja de funcionar: publique siempre con `C:\dumptrack pro\publicar.bat` (después de `build.bat`), que sube el zip, el .sha256 y el instalador juntos. |
| Precio | `precioDesde: '$99'` → muestra "Desde $99 al mes" |
| Video | El código de YouTube o `'assets/demo.mp4'` |
| Capturas | Guarde las imágenes en `assets/capturas/` y agréguelas a la lista `capturas`. Use datos de ejemplo, nunca de clientes reales. |
| Testimonios | Solo de clientes reales y con su permiso. |
| Estadísticas | Token de Cloudflare Web Analytics en `cloudflareToken` |

## Revise estos textos (los escribí yo, cámbielos si algo no es exacto)
- **Quiénes somos** (`index.html`, sección NOSOTROS): cuente su propia historia. Para la foto, guarde una suya como `assets/nosotros.jpg`; mientras no exista se ve la foto del camión.
- **Preguntas frecuentes**: confirme las respuestas (Windows, funciona sin internet, respaldos, versión del chofer, ayuda para pasar datos).
- **Precios**: "precio según tu flota", "todo incluido, sin módulos extra". Ajústelo a cómo cobra de verdad.
- **Guías**: son informativas y dicen que se consulte al contador.

## Cambiar textos
Cada texto está dos veces, uno en cada idioma:
`<span lang="es">Texto en español</span><span lang="en">English text</span>`
Cambie los dos.

## Agregar un producto nuevo
En la sección `PRODUCTOS` de `index.html`, copie un bloque `<article class="prod">…</article>`,
cambie el nombre y la descripción, y use la etiqueta:
- `<span class="badge on">` para "Disponible"
- `<span class="badge soon">` para "En desarrollo" (con su botón "Avísame cuando salga")

Agréguelo también a la lista "Me interesa" del formulario de contacto y al pie de página.

## Publicarla en fab-visual.net
Se puede subir gratis a Cloudflare Pages, Netlify o GitHub Pages, y luego apuntar el
dominio fab-visual.net desde el panel DNS de OpenSRS.

## Después de publicar
1. **Google Search Console** (search.google.com/search-console): agregue fab-visual.net y envíe `https://fab-visual.net/sitemap.xml`.
2. **Perfil de Google Business** (business.google.com): cree la ficha de Fab-Visual en Florida,
   con el enlace a la página, el correo y el WhatsApp. Si no atiende en un local, márquelo como
   "negocio de servicio" y oculte la dirección.
3. Pruebe la imagen al compartir pegando el enlace en un chat de WhatsApp.
