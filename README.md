# Bazar Navideño Fundadores de Placilla

Aplicación React en español para el bazar del 18 al 24 de diciembre de 2026 en el estacionamiento de Unimarc Placilla. Incluye un catálogo, fichas de productos y un plano interactivo de los 15 stands numerados.

## Ejecutar en desarrollo

```sh
npm ci
npm run dev
```

`npm run build` genera el sitio estático en `dist/`.

## Actualizar el catálogo

Edita `src/catalogo.js` y agrega una ficha por expositor confirmado con un `id` único, su nombre, stand, categoría, descripción y productos. Deja `stand: null` si el expositor no tiene stand asignado: la ficha aparece en el catálogo, pero no en el plano. Guarda las imágenes en `public/assets/` y registra cada una en `photos` con su ruta relativa `assets/nombre.webp` y su texto alternativo. La primera foto es la portada de la tarjeta y todas forman la galería de la ficha. Deja `photos: []` si aún no hay fotos. En `instagram` va el usuario sin @ y la ficha muestra un enlace al perfil.

En `whatsapp`, usa el número que el expositor autorice, con código de país. Para un celular chileno el formato es `+56 9 XXXX XXXX`, reemplazando las X por sus dígitos. Cada ficha construye un enlace `wa.me` para su propio destinatario con un saludo prellenado. Si el expositor usa un enlace propio de WhatsApp Business, pega el enlace `https://wa.me/...` completo y la ficha lo usa tal cual. Deja `null` si el contacto sigue pendiente.

El número de la organización publicado en el afiche se configura por separado en `src/main.jsx`. Modifica allí el horario cuando esté confirmado.
