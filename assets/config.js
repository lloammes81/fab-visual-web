/* ============================================================
   AJUSTES DE LA PÁGINA — este es el único archivo que hay que tocar
   para activar WhatsApp, el formulario, precios, video, capturas,
   testimonios y estadísticas. Lo que esté vacío ('' o []) no se muestra.
   ============================================================ */
window.FV_CONFIG = {

  // WhatsApp: código de país + número, solo dígitos. Ej.: '13055551234'
  // Si está vacío, el botón verde de WhatsApp no aparece.
  whatsapp: '',

  // Formulario de contacto: los mensajes llegan a DumpTrack Pro Admin → "Mensajes web"
  // y además te avisan por correo. Si está vacío, "Enviar" abre el programa de correo del visitante.
  formEndpoint: 'https://us-central1-dumptrack-pro-4e06c.cloudfunctions.net/contactoWeb',

  // Instalador de DumpTrack Pro para Windows (siempre la última versión publicada en GitHub).
  descarga: 'https://github.com/lloammes81/dumptrack-pro/releases/latest/download/DumpTrack-Pro-Setup.exe',

  // Precio de referencia de DumpTrack Pro. Ej.: '$99'
  // Si está vacío, se muestra "Precio según tu flota".
  precioDesde: '',
  precioPeriodo: { es: 'al mes', en: 'per month' },

  // Video de demostración: el código de YouTube (lo que va después de "v=")
  // o un archivo dentro de la carpeta assets, ej.: 'assets/demo.mp4'
  video: '',

  // Capturas de pantalla de DumpTrack Pro. Ponga las imágenes en assets/capturas/
  // y agregue una línea por imagen. Use datos de ejemplo, no de clientes reales.
  capturas: [
    // { img: 'assets/capturas/trabajos.png', es: 'Trabajos del día', en: "Today's jobs" },
    // { img: 'assets/capturas/pagos.png',    es: 'Pagos a choferes', en: 'Driver pay' },
  ],

  // Testimonios: solo de clientes reales y con su permiso.
  testimonios: [
    // { nombre: 'Nombre Apellido', compania: 'Compañía LLC', camiones: 6,
    //   es: 'Lo que dijo, en español.', en: 'What they said, in English.' },
  ],

  // Estadísticas de visitas: token de Cloudflare Web Analytics (dash.cloudflare.com → Web Analytics).
  cloudflareToken: ''
};
