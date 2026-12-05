export const categories = [
  { id: 'decoracion', label: 'Decoración' },
  { id: 'gastronomia', label: 'Gastronomía' },
  { id: 'accesorios', label: 'Accesorios' },
  { id: 'bienestar', label: 'Bienestar' },
];

// Una ficha por expositor confirmado, con un `id` único. `stand` es el número del plano,
// o null mientras no tenga stand asignado.
// `image` es una ruta dentro de public/ (por ejemplo 'assets/antugustos.webp') o null.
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
    image: 'assets/antugustos.webp',
    imageAlt: 'Pechera, sombrero, portacuchillos y portacopas de cuero sobre el pasto',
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
