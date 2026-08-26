import {
  AppBar,
  Badge,
  Box,
  Container,
  IconButton,
  InputAdornment,
  TextField,
  Toolbar,
  Tooltip,
  Typography,
} from '@mui/material'
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined'
import SearchRoundedIcon from '@mui/icons-material/SearchRounded'
import LightModeRoundedIcon from '@mui/icons-material/LightModeRounded'
import DarkModeRoundedIcon from '@mui/icons-material/DarkModeRounded'
import DevicesRoundedIcon from '@mui/icons-material/DevicesRounded'

/**
 * Barra superior de la aplicación.
 *
 * Este componente no guarda estado propio. Recibe del padre App todos sus datos
 * y funciones por medio de props. Así es más sencillo reutilizarlo y probarlo.
 */
export default function Header({
  mode,
  onToggleMode,
  search,
  onSearchChange,
  cartCount,
  onCartOpen,
}) {
  return (
    <AppBar
      position="sticky"
      color="inherit"
      elevation={0}
      sx={{
        borderBottom: 1,
        borderColor: 'divider',
        backdropFilter: 'blur(14px)',
        // También podemos consultar el tema actual dentro de sx.
        bgcolor: (theme) =>
          theme.palette.mode === 'light'
            ? 'rgba(255,255,255,.9)'
            : 'rgba(15,23,42,.9)',
      }}
    >
      <Container maxWidth="lg">
        <Toolbar
          disableGutters
          sx={{ minHeight: { xs: 68, sm: 76 }, gap: { xs: 1, sm: 2 } }}
        >
          <DevicesRoundedIcon color="primary" sx={{ fontSize: 30 }} />
          <Typography
            variant="h6"
            sx={{
              fontWeight: 850,
              whiteSpace: 'nowrap',
              // xs y sm son tamaños responsive definidos por MUI.
              display: { xs: 'none', sm: 'block' },
            }}
          >
            TechStore <Box component="span" color="primary.main">UI</Box>
          </Typography>

          {/* Campo controlado: value viene de App y onChange actualiza App. */}
          <TextField
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Buscar productos..."
            size="small"
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchRoundedIcon />
                  </InputAdornment>
                ),
              },
            }}
            sx={{
              ml: { sm: 'auto' },
              width: { xs: '100%', sm: 300 },
              '& .MuiOutlinedInput-root': { bgcolor: 'action.hover' },
            }}
          />

          <Tooltip
            title={
              mode === 'light'
                ? 'Activar modo oscuro'
                : 'Activar modo claro'
            }
          >
            <IconButton
              onClick={onToggleMode}
              color="inherit"
              aria-label="Cambiar tema"
            >
              {mode === 'light' ? (
                <DarkModeRoundedIcon />
              ) : (
                <LightModeRoundedIcon />
              )}
            </IconButton>
          </Tooltip>

          <Tooltip title="Abrir carrito">
            <IconButton
              onClick={onCartOpen}
              color="inherit"
              aria-label={`Carrito con ${cartCount} productos`}
            >
              <Badge badgeContent={cartCount} color="primary">
                <ShoppingCartOutlinedIcon />
              </Badge>
            </IconButton>
          </Tooltip>
        </Toolbar>
      </Container>
    </AppBar>
  )
}
