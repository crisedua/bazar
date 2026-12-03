export const categories = [
  { id: 'decoracion', label: 'Decoración' },
  { id: 'gastronomia', label: 'Gastronomía' },
  { id: 'accesorios', label: 'Accesorios' },
  { id: 'bienestar', label: 'Bienestar' },
];

const illustrativeImages = {
  decoracion: 'Adornos artesanales de madera y fibras naturales',
  gastronomia: 'Galletas navideñas decoradas sobre un plato de cerámica',
  accesorios: 'Aros, anillos y piezas de joyería sobre lino',
  bienestar: 'Velas en frascos y jabón artesanal con hojas de eucalipto',
};

// Reemplazar las fichas de ejemplo por el listado confirmado, manteniendo
// el número de stand del plano y un número de WhatsApp autorizado por expositor.
const sampleVendors = [
  [1, 'Taller Nochebuena', 'decoracion', 'Adornos hechos a mano en madera y fibras naturales para vestir la casa en Navidad.', ['Adornos de madera', 'Guirnaldas', 'Figuras para el árbol']],
  [2, 'Dulce Placilla', 'gastronomia', 'Repostería casera para compartir en la mesa navideña o llevar de regalo.', ['Galletas navideñas', 'Pan de Pascua', 'Cajas de regalo']],
  [4, 'Hebra Austral', 'accesorios', 'Accesorios livianos de verano y piezas textiles hechas a mano.', ['Aros artesanales', 'Bolsos de tela', 'Cintillos']],
  [6, 'Calma Nativa', 'bienestar', 'Velas y jabones artesanales en aromas de hierbas y cítricos.', ['Velas de soya', 'Jabones botánicos', 'Sets de regalo']],
  [8, 'La Casita de Madera', 'decoracion', 'Piezas de madera para regalar, decorar o disfrutar en la mesa.', ['Figuras decorativas', 'Tablas de madera', 'Portavelas']],
  [10, 'Despensa del Puerto', 'gastronomia', 'Preparaciones artesanales para acompañar un picoteo de verano.', ['Mermeladas', 'Conservas', 'Frutos secos']],
  [12, 'Brillo del Bosque', 'accesorios', 'Joyería artesanal inspirada en colores y texturas de la naturaleza.', ['Aros', 'Collares', 'Anillos ajustables']],
  [15, 'Botánica del Patio', 'bienestar', 'Jabones y detalles aromáticos hechos en pequeños lotes.', ['Jabones artesanales', 'Sales de baño', 'Saquitos aromáticos']],
];

export const vendors = sampleVendors.map(([stand, name, category, description, products]) => ({
  stand,
  name,
  category,
  description,
  products,
  image: `assets/${category}.webp`,
  imageAlt: illustrativeImages[category],
  whatsapp: null,
  sample: true,
}));

/** Formato internacional con código de país. WhatsApp requiere solo dígitos en la URL. */
export function whatsappLink(phone, name) {
  if (typeof phone !== 'string') return null;

  const number = phone.trim().replace(/[\s()-]/g, '').replace(/^\+/, '');
  if (!/^[1-9]\d{7,14}$/.test(number)) return null;

  const greeting = `¡Hola${name ? `, ${name}` : ''}! Vi su stand en el Bazar Navideño de Placilla y me gustaría saber más sobre sus productos.`;
  return `https://wa.me/${number}?text=${encodeURIComponent(greeting)}`;
}
