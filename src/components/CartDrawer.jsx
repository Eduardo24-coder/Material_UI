import {
  Box,
  Button,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Stack,
  Typography,
} from '@mui/material'
import CloseRoundedIcon from '@mui/icons-material/CloseRounded'
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded'
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined'

/** Panel lateral que muestra el contenido actual del carrito. */
export default function CartDrawer({ open, onClose, cart, onRemove }) {
  // Multiplica precio por cantidad y acumula todos los subtotales.
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  )

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      slotProps={{
        // En móvil ocupa todo el ancho; desde sm mide 410 píxeles.
        paper: { sx: { width: { xs: '100%', sm: 410 } } },
      }}
    >
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        p={2.5}
      >
        <Typography variant="h5" fontWeight={850}>
          Tu carrito
        </Typography>
        <IconButton onClick={onClose} aria-label="Cerrar carrito">
          <CloseRoundedIcon />
        </IconButton>
      </Stack>

      <Divider />

      {/* El operador ternario muestra la lista o el estado vacío. */}
      {cart.length > 0 ? (
        <>
          {/* Fragment <> permite devolver varios elementos sin agregar otro div. */}
          <List sx={{ flexGrow: 1, overflow: 'auto', p: 2 }}>
            {cart.map((item) => (
              <ListItem
                key={item.id}
                divider
                disableGutters
                secondaryAction={
                  <IconButton
                    onClick={() => onRemove(item.id)}
                    color="error"
                    aria-label={`Eliminar ${item.name}`}
                  >
                    <DeleteOutlineRoundedIcon />
                  </IconButton>
                }
              >
                <ListItemText
                  primary={
                    <Typography fontWeight={750}>{item.name}</Typography>
                  }
                  secondary={`Cantidad: ${item.quantity} · Q ${(
                    item.price * item.quantity
                  ).toLocaleString('es-GT')}`}
                />
              </ListItem>
            ))}
          </List>

          <Box sx={{ p: 3, borderTop: 1, borderColor: 'divider' }}>
            <Stack direction="row" justifyContent="space-between" mb={2}>
              <Typography variant="h6">Total</Typography>
              <Typography variant="h5" fontWeight={850}>
                Q {total.toLocaleString('es-GT')}
              </Typography>
            </Stack>
            {/* Es una demostración: el pago está deshabilitado intencionalmente. */}
            <Button variant="contained" size="large" fullWidth disabled>
              Checkout no disponible
            </Button>
            <Typography
              variant="caption"
              color="text.secondary"
              display="block"
              textAlign="center"
              mt={1}
            >
              Demo educativa · No se procesan pagos
            </Typography>
          </Box>
        </>
      ) : (
        <Stack
          flexGrow={1}
          alignItems="center"
          justifyContent="center"
          color="text.secondary"
          p={4}
          textAlign="center"
        >
          <ShoppingCartOutlinedIcon
            sx={{ fontSize: 72, mb: 2, opacity: 0.5 }}
          />
          <Typography variant="h6">Tu carrito está vacío</Typography>
          <Typography>Agrega productos desde el catálogo.</Typography>
        </Stack>
      )}
    </Drawer>
  )
}
