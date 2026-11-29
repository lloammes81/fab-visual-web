/* ============================================================
   AJUSTES DE LA PÁGINA — se editan desde DumpTrack Pro Admin → "Sitio web".
   (También se puede editar a mano, pero lo que va entre FV_CONFIG = y el
   último }; tiene que seguir siendo JSON válido: comillas dobles, sin comas
   al final y sin comentarios.) Lo que esté vacío ("" o []) no se muestra.

   whatsapp        código de país + número, solo dígitos. Ej.: "13055551234"
   formEndpoint    a dónde llegan los mensajes del formulario (consola Admin)
   pedirDescargaEndpoint  a dónde se pide el código antes de descargar DumpTrack Pro
   descarga        instalador de DumpTrack Pro (último lanzamiento de GitHub)
   precioDesde     precio de referencia. Ej.: "$99". Vacío = "Precio según tu flota"
   precioPeriodo   texto junto al precio, en español e inglés
   video           código de YouTube (lo que va después de "v=") o "assets/demo.mp4"
   capturas        [{ "img": "assets/capturas/x.png", "es": "...", "en": "..." }]
                   con datos de ejemplo, nunca de clientes reales
   testimonios     [{ "nombre", "compania", "camiones", "es", "en" }]
                   solo de clientes reales y con su permiso
   cloudflareToken token de Cloudflare Web Analytics (estadísticas sin cookies)
   ============================================================ */
window.FV_CONFIG = {
  "whatsapp": "",
  "formEndpoint": "https://us-central1-dumptrack-pro-4e06c.cloudfunctions.net/contactoWeb",
  "pedirDescargaEndpoint": "https://us-central1-dumptrack-pro-4e06c.cloudfunctions.net/pedirDescarga",
  "descarga": "https://github.com/lloammes81/dumptrack-pro/releases/latest/download/DumpTrack-Pro-Setup.exe",
  "precioDesde": "",
  "precioPeriodo": { "es": "al mes", "en": "per month" },
  "video": "",
  "capturas": [],
  "testimonios": [],
  "cloudflareToken": ""
};
