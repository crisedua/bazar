export const categories = [
  { id: 'decoracion', label: 'Decoración' },
  { id: 'gastronomia', label: 'Gastronomía' },
  { id: 'accesorios', label: 'Accesorios' },
  { id: 'bienestar', label: 'Bienestar' },
];

// Una ficha por expositor confirmado, con un `id` único. `stand` es el número del plano,
// o null mientras no tenga stand asignado.
// `photos` es la galería de la ficha: rutas dentro de public/ con su texto alternativo.
// La primera foto es la portada de la tarjeta. Usa [] si aún no hay fotos.
// `whatsapp` va con código de país y solo si el expositor lo autoriza; `instagram` es el usuario sin @.
export const vendors = [
  {
    id: 'antugustos',
    stand: null,
    name: 'Antugustos',
    category: 'accesorios',
    description: 'Cuero artesanal y sabores para la parrilla. Accesorios de cuero hechos a mano, juegos para la sobremesa y una línea de aliños, con opción de personalizar cada pieza para regalo.',
    products: [
      'Pecheras y sets parrilleros de cuero',
      'Aliños, especias y merkén ahumado',
      'Billeteras, tarjeteros y portapasaportes',
      'Portacuchillos y portacopas',
      'Sets de cachos y dominó',
      'Sombreros y gillettes de cuero',
      'Ponchos de lana',
      'Llaveros, portalentes y portaencendedores',
      'Regalos personalizados y corporativos',
    ],
    photos: [
      { src: 'assets/antugustos/set-parrillero.webp', alt: 'Pechera, sombrero, portacuchillos y portacopas de cuero sobre el pasto' },
      { src: 'assets/antugustos/billeteras.webp', alt: 'Billeteras y tarjeteros de cuero en distintos colores y diseños' },
      { src: 'assets/antugustos/alinos.webp', alt: 'Frasco de aliño de especias deshidratadas con etiqueta de cuero' },
      { src: 'assets/antugustos/merken-y-pastas.webp', alt: 'Frascos de pasta de ají, pasta de merkén ahumado y merkén ahumado' },
      { src: 'assets/antugustos/cachos-y-domino.webp', alt: 'Cachos de cuero con dados, dominó y estuches de cuero' },
      { src: 'assets/antugustos/sombreros.webp', alt: 'Tres sombreros de cuero en tonos café' },
      { src: 'assets/antugustos/llaveros.webp', alt: 'Llaveros y portaencendedor de cuero dorado' },
      { src: 'assets/antugustos/portaencendedor.webp', alt: 'Portaencendedor de cuero rojo con remaches' },
    ],
    whatsapp: null,
    instagram: 'antugustos',
  },
];

/** Formato internacional con código de país. WhatsApp requiere solo dígitos en la URL. */
export function whatsappLink(phone, name) {
  if (typeof phone !== 'string') return null;

  const number = phone.trim().replace(/[\s()-]/g, '').replace(/^\+/, '');
  if (!/^[1-9]\d{7,14}$/.test(number)) return null;

  const greeting = `¡Hola${name ? `, ${name}` : ''}! Vi su stand en el Bazar Navideño de Placilla y me gustaría saber más sobre sus productos.`;
  return `https://wa.me/${number}?text=${encodeURIComponent(greeting)}`;
}
