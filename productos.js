/* ═══ CATÁLOGO DE PRODUCTOS ═══════════════════════════════════════
   Para AGREGAR un mueble: copiá un bloque { ... }, pegalo abajo y cambiá los datos.
   Para QUITARLO: borrá su bloque completo, desde { hasta },

   nombre       Nombre que ve el cliente (también va en el mensaje de WhatsApp).
   ambiente     'Dormitorio', 'Comedor', 'Living'... Si escribís uno nuevo,
                su filtro aparece solo.
   descripcion  Una o dos frases.
   precio       Número sin puntos ni signo: 250000. Con null dice "Consultar precio".
   foto         Archivo dentro de la carpeta images, con el nombre exacto
                (respetando mayúsculas y espacios).
   web          Opcional: versiones livianas de la foto en images/web.
                En un producto nuevo podés borrar esta línea.
   ════════════════════════════════════════════════════════════════ */
const PRODUCTOS = [
  {
    nombre: 'Placar 1.60×2.20×0.53m',
    ambiente: 'Dormitorio',
    descripcion: 'Amplio espacio de guardado con diseño moderno. Ideal para dormitorios.',
    precio: null,
    foto: 'Placar 1.60x.2.20x0.53m.jpeg',
    web: { archivo: 'placar', anchos: [480, 800, 1200] },
  },
  {
    nombre: 'Frente Placard 1.70×2.40m',
    ambiente: 'Dormitorio',
    descripcion: 'Frente de placard de gran porte, elegante y funcional para cualquier ambiente.',
    precio: null,
    foto: 'Frente placard 1.70x2.40m.jpeg',
    web: { archivo: 'frente-placard', anchos: [480, 720] },
  },
  {
    nombre: 'Chifoniers',
    ambiente: 'Dormitorio',
    descripcion: 'Cómodas y prácticas, perfectas para organizar el dormitorio con estilo.',
    precio: null,
    foto: 'Chifoniers.jpeg',
    web: { archivo: 'chifoniers', anchos: [480, 800, 1200] },
  },
  {
    nombre: 'Juego de Comedor Tapizado',
    ambiente: 'Comedor',
    descripcion: 'Mesa y sillas tapizadas para transformar tu comedor en un espacio de reunión.',
    precio: null,
    foto: 'Juego de Comedor Tapizado.jpeg',
    web: { archivo: 'juego-comedor', anchos: [480, 800, 1200] },
  },
  {
    nombre: 'Modular Cristalero 1.20m',
    ambiente: 'Living',
    descripcion: 'Modular con cristalero para exhibir con elegancia en el living o comedor.',
    precio: null,
    foto: 'Modular Cristalero 1.20m.jpeg',
    web: { archivo: 'modular-cristalero', anchos: [480, 800, 1200] },
  },
];
