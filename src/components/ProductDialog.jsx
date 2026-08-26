import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  Stack,
  Typography,
} from '@mui/material'
import CloseRoundedIcon from '@mui/icons-material/CloseRounded'
import AddShoppingCartRoundedIcon from '@mui/icons-material/AddShoppingCartRounded'
import ProductImage from './ProductImage'

/** Ventana modal que presenta información ampliada del producto seleccionado. */
export default function ProductDialog({ product, onClose, onAdd }) {
  // Si App no ha seleccionado un producto, el componente no dibuja nada.
  if (!product) return null

  return (
    <Dialog
      open
      maxWidth="md"
      fullWidth
      onClose={onClose}
      slotProps={{ paper: { sx: { borderRadius: 3 } } }}
    >
      <DialogTitle
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        Detalles del producto
        <IconButton onClick={onClose} aria-label="Cerrar">
          <CloseRoundedIcon />
        </IconButton>
      </DialogTitle>

      <Divider />

      <DialogContent>
        {/* En móvil forma una columna; desde md muestra imagen y texto en fila. */}
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={4}>
          <Box
            sx={{ width: { xs: '100%', md: '48%' }, flexShrink: 0 }}
          >
            <ProductImage
              product={product}
              height={300}
              borderRadius={2}
            />
          </Box>
          <Stack
            alignItems="flex-start"
            justifyContent="center"
            spacing={1.5}
          >
            <Chip label={product.category} color="primary" variant="outlined" />
            <Typography variant="h4" fontWeight={850}>
              {product.name}
            </Typography>
            <Typography color="text.secondary" lineHeight={1.7}>
              {product.description}
            </Typography>
            <Typography variant="h4" fontWeight={850}>
              Q {product.price.toLocaleString('es-GT')}
            </Typography>
          </Stack>
        </Stack>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 3 }}>
        <Button onClick={onClose} color="inherit">
          Cerrar
        </Button>
        <Button
          variant="contained"
          startIcon={<AddShoppingCartRoundedIcon />}
          onClick={() => onAdd(product)}
        >
          Agregar al carrito
        </Button>
      </DialogActions>
    </Dialog>
  )
}
