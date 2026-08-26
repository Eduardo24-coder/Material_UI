import { useMemo, useState } from 'react'
import { Alert, Box, Container, CssBaseline, FormControl, Grid, InputLabel, MenuItem, Select, Snackbar, Stack, ThemeProvider, Typography, createTheme } from '@mui/material'
import SearchOffRoundedIcon from '@mui/icons-material/SearchOffRounded'
import Header from './components/Header'
import ProductCard from './components/ProductCard'
import ProductDialog from './components/ProductDialog'
import CartDrawer from './components/CartDrawer'
import { products } from './data/products'

export default function App() {
  const [mode, setMode] = useState('light')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('Todas')
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [cartOpen, setCartOpen] = useState(false)
  const [cart, setCart] = useState([])
  const [notificationOpen, setNotificationOpen] = useState(false)

  const theme = useMemo(() => createTheme({
    palette: { mode, primary: { main: mode === 'light' ? '#2563eb' : '#60a5fa' }, secondary: { main: '#7c3aed' }, background: { default: mode === 'light' ? '#f6f8fc' : '#0b1120' } },
    shape: { borderRadius: 14 },
    typography: { fontFamily: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif', h1: { fontWeight: 800, letterSpacing: '-0.04em' }, h2: { fontWeight: 750, letterSpacing: '-0.03em' }, button: { fontWeight: 700, textTransform: 'none' } },
    components: { MuiCard: { styleOverrides: { root: { backgroundImage: 'none' } } }, MuiButton: { defaultProps: { disableElevation: true } } },
  }), [mode])

  const categories = ['Todas', ...new Set(products.map((product) => product.category))]
  const filteredProducts = products.filter((product) => {
    const query = search.trim().toLowerCase()
    return (product.name.toLowerCase().includes(query) || product.category.toLowerCase().includes(query)) && (category === 'Todas' || product.category === category)
  })
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  const addToCart = (product) => {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id)
      return existing ? current.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item) : [...current, { ...product, quantity: 1 }]
    })
    setNotificationOpen(true)
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Header mode={mode} onToggleMode={() => setMode((current) => current === 'light' ? 'dark' : 'light')} search={search} onSearchChange={setSearch} cartCount={itemCount} onCartOpen={() => setCartOpen(true)} />
      <Box component="main" sx={{ minHeight: '100vh', pb: 8 }}>
        <Box sx={{ color: 'white', py: { xs: 6, md: 9 }, background: 'linear-gradient(125deg, #0f172a 0%, #1e3a8a 55%, #6d28d9 120%)', position: 'relative', overflow: 'hidden', '&::after': { content: '""', position: 'absolute', width: 360, height: 360, borderRadius: '50%', bgcolor: 'rgba(96,165,250,.2)', right: -80, top: -180 } }}>
          <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
            <Typography variant="overline" sx={{ color: '#bfdbfe', fontWeight: 800, letterSpacing: 2 }}>Tecnología para tu día a día</Typography>
            <Typography variant="h1" sx={{ fontSize: { xs: '2.35rem', md: '4rem' }, maxWidth: 700, mt: 1 }}>Encuentra tu próximo dispositivo favorito.</Typography>
            <Typography sx={{ color: '#dbeafe', mt: 2, maxWidth: 590, fontSize: { xs: '1rem', md: '1.15rem' } }}>Productos seleccionados, diseño moderno y una experiencia construida completamente con Material UI.</Typography>
          </Container>
        </Box>
        <Container maxWidth="lg" sx={{ mt: { xs: 4, md: 6 } }}>
          <Stack direction={{ xs: 'column', sm: 'row' }} alignItems={{ sm: 'center' }} justifyContent="space-between" gap={2} mb={3}>
            <Box><Typography variant="h2" sx={{ fontSize: { xs: '1.8rem', md: '2.25rem' } }}>Catálogo</Typography><Typography color="text.secondary">{filteredProducts.length} productos disponibles</Typography></Box>
            <FormControl size="small" sx={{ minWidth: { xs: '100%', sm: 210 } }}>
              <InputLabel id="category-label">Categoría</InputLabel>
              <Select labelId="category-label" value={category} label="Categoría" onChange={(event) => setCategory(event.target.value)}>{categories.map((item) => <MenuItem key={item} value={item}>{item}</MenuItem>)}</Select>
            </FormControl>
          </Stack>
          {filteredProducts.length ? <Grid container spacing={3}>{filteredProducts.map((product) => <Grid key={product.id} size={{ xs: 12, sm: 6, md: 4 }}><ProductCard product={product} onDetails={setSelectedProduct} onAdd={addToCart} /></Grid>)}</Grid> : <Stack alignItems="center" py={10} color="text.secondary"><SearchOffRoundedIcon sx={{ fontSize: 64, mb: 2 }} /><Typography variant="h6">No encontramos productos</Typography><Typography>Prueba otra búsqueda o categoría.</Typography></Stack>}
        </Container>
      </Box>
      <ProductDialog product={selectedProduct} onClose={() => setSelectedProduct(null)} onAdd={addToCart} />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} cart={cart} onRemove={(id) => setCart((current) => current.filter((item) => item.id !== id))} />
      <Snackbar open={notificationOpen} autoHideDuration={2800} onClose={() => setNotificationOpen(false)} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}><Alert severity="success" variant="filled" onClose={() => setNotificationOpen(false)} sx={{ width: '100%' }}>Producto agregado al carrito correctamente.</Alert></Snackbar>
    </ThemeProvider>
  )
}
