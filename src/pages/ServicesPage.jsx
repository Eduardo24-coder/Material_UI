import { Box, Button, Grid, Stack, Typography } from '@mui/material'
import AddRoundedIcon from '@mui/icons-material/AddRounded'
import ServiceCard from '../components/ServiceCard'
export default function ServicesPage({ services, onNew, onEdit, onToggle, onDelete }) {
  return <Stack spacing={3}><Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ sm: 'center' }} gap={2}><Box><Typography variant="h4" fontWeight={900}>Servicios</Typography><Typography color="text.secondary">Tu catálogo de técnicas y retoques</Typography></Box><Button variant="contained" startIcon={<AddRoundedIcon />} onClick={onNew} sx={{ alignSelf: { xs: 'stretch', sm: 'center' } }}>Nuevo servicio</Button></Stack><Grid container spacing={2}>{services.map((item) => <Grid key={item.id} size={{ xs: 12, sm: 6, xl: 4 }}><ServiceCard service={item} onEdit={onEdit} onToggle={onToggle} onDelete={onDelete} /></Grid>)}</Grid></Stack>
}
