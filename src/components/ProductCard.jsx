import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Chip,
  Stack,
  Typography,
} from '@mui/material'
import AddShoppingCartRoundedIcon from '@mui/icons-material/AddShoppingCartRounded'
import ProductImage from './ProductImage'

// Relaciona cada etiqueta del producto con un color semántico de MUI.
const tagColor = {
  Nuevo: 'primary',
  Oferta: 'error',
  Popular: 'secondary',
}

/** Tarjeta reutilizable que recibe un producto y dos funciones como props. */
export default function ProductCard({ product, onDetails, onAdd }) {
  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        border: 1,
        borderColor: 'divider',
        transition: 'transform .2s, box-shadow .2s',
        '&:hover': { transform: 'translateY(-5px)', boxShadow: 8 },
      }}
    >
      <Box sx={{ position: 'relative', overflow: 'hidden' }}>
        <CardMedia component="div">
          <ProductImage product={product} />
        </CardMedia>
        <Chip
          label={product.tag}
          color={tagColor[product.tag]}
          size="small"
          sx={{
            position: 'absolute',
            top: 14,
            left: 14,
            fontWeight: 800,
          }}
        />
      </Box>

      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="caption" color="primary" fontWeight={800}>
          {product.category.toUpperCase()}
        </Typography>
        <Typography variant="h6" mt={0.5} fontWeight={800}>
          {product.name}
        </Typography>
        <Typography
          color="text.secondary"
          sx={{
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            mt: 1,
            minHeight: 48,
          }}
        >
          {product.description}
        </Typography>
        <Typography variant="h5" fontWeight={850} mt={2}>
          Q {product.price.toLocaleString('es-GT')}
        </Typography>
      </CardContent>

      <CardActions sx={{ p: 2, pt: 0 }}>
        <Stack direction="row" spacing={1} width="100%">
          {/* La función se envuelve para ejecutarla al hacer clic, no al renderizar. */}
          <Button
            variant="outlined"
            fullWidth
            onClick={() => onDetails(product)}
          >
            Ver detalles
          </Button>
          <Button
            variant="contained"
            fullWidth
            startIcon={<AddShoppingCartRoundedIcon />}
            onClick={() => onAdd(product)}
          >
            Agregar
          </Button>
        </Stack>
      </CardActions>
    </Card>
  )
}
