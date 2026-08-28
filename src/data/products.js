// Ruta pública de la imagen local. Vite sirve la carpeta public desde la raíz.
// BASE_URL permite que el recurso funcione tanto en desarrollo local como
// publicado dentro de /Material_UI/ en GitHub Pages.
const sprite = `${import.meta.env.BASE_URL}assets/tech-products.webp.png`

/**
 * Datos mock (de demostración).
 *
 * No vienen de una API ni de una base de datos. Cada objeto representa un
 * producto. La propiedad position selecciona una celda diferente del sprite.
 */
export const products = [
  {
    id: 1,
    name: 'NovaBook Air',
    category: 'Computadoras',
    price: 7899,
    tag: 'Nuevo',
    position: '0% 0%',
    description:
      'Laptop ultraligera con pantalla de 14 pulgadas, gran autonomía y rendimiento fluido para estudio y trabajo.',
  },
  {
    id: 2,
    name: 'Pulse X Pro',
    category: 'Smartphones',
    price: 4299,
    tag: 'Popular',
    position: '33.333% 0%',
    description:
      'Smartphone ágil con pantalla OLED, cámara avanzada y batería diseñada para acompañarte todo el día.',
  },
  {
    id: 3,
    name: 'Aura Sound',
    category: 'Audio',
    price: 999,
    tag: 'Oferta',
    position: '66.666% 0%',
    description:
      'Audífonos inalámbricos con cancelación de ruido, audio envolvente y almohadillas de alta comodidad.',
  },
  {
    id: 4,
    name: 'Glide Pro',
    category: 'Accesorios',
    price: 349,
    tag: 'Popular',
    position: '100% 0%',
    description:
      'Mouse inalámbrico ergonómico con sensor de alta precisión y batería de larga duración.',
  },
  {
    id: 5,
    name: 'KeyForge Mini',
    category: 'Accesorios',
    price: 649,
    tag: 'Nuevo',
    position: '0% 100%',
    description:
      'Teclado mecánico compacto con respuesta táctil, iluminación ajustable y conexión inalámbrica.',
  },
  {
    id: 6,
    name: 'Vision 27',
    category: 'Monitores',
    price: 2399,
    tag: 'Oferta',
    position: '33.333% 100%',
    description:
      'Monitor de 27 pulgadas con colores vibrantes, alta definición y diseño de bordes delgados.',
  },
  {
    id: 7,
    name: 'Canvas Tab',
    category: 'Tablets',
    price: 3199,
    tag: 'Nuevo',
    position: '66.666% 100%',
    description:
      'Tablet versátil con pantalla nítida y desempeño ideal para entretenimiento, apuntes y creatividad.',
  },
  {
    id: 8,
    name: 'Orbit Watch',
    category: 'Wearables',
    price: 1299,
    tag: 'Popular',
    position: '100% 100%',
    description:
      'Smartwatch elegante con seguimiento deportivo, métricas de bienestar y notificaciones inteligentes.',
  },
].map((product) => ({
  // Añadimos la misma ruta a todos sin repetirla manualmente en cada objeto.
  ...product,
  image: sprite,
}))
