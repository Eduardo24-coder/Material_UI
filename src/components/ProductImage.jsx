import { Box } from '@mui/material'
export default function ProductImage({ product, height = 220, borderRadius = 0 }) {
  return <Box role="img" aria-label={product.name} sx={{ height, width: '100%', borderRadius, backgroundImage: `url(${product.image})`, backgroundSize: '400% 200%', backgroundPosition: product.position, backgroundRepeat: 'no-repeat', bgcolor: '#f3f4f6' }} />
}
