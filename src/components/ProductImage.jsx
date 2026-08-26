import { Box } from '@mui/material'

/**
 * Muestra una sección de la imagen que contiene los ocho productos.
 *
 * La imagen es un "sprite": un único archivo dividido visualmente en 4 columnas
 * y 2 filas. product.position elige qué sección aparece en cada tarjeta. Esto
 * permite usar imágenes locales y evita depender de servicios externos.
 */
export default function ProductImage({
  product,
  height = 220,
  borderRadius = 0,
}) {
  return (
    <Box
      role="img"
      aria-label={product.name}
      sx={{
        height,
        width: '100%',
        borderRadius,
        backgroundImage: `url(${product.image})`,
        backgroundSize: '400% 200%',
        backgroundPosition: product.position,
        backgroundRepeat: 'no-repeat',
        bgcolor: '#f3f4f6',
      }}
    />
  )
}
