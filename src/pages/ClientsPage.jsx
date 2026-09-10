import { Box, Button, Grid, InputAdornment, Stack, TextField, Typography } from '@mui/material'
import AddRoundedIcon from '@mui/icons-material/AddRounded'
import SearchRoundedIcon from '@mui/icons-material/SearchRounded'
import ClientCard from '../components/ClientCard'
import { getClientSummary } from '../utils/studioCalculations'
export default function ClientsPage({ clients, appointments, sales, search, onSearch, onSelect, onEdit, onDelete, onNew }) {
  const visible = clients.filter((item) => item.name.toLowerCase().includes(search.toLowerCase()) || item.phone.includes(search))
  return <Stack spacing={3}><Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ sm: 'center' }} gap={2}><Box><Typography variant="h4" fontWeight={900}>Clientas</Typography><Typography color="text.secondary">Información e historial en un solo lugar</Typography></Box><Button variant="contained" startIcon={<AddRoundedIcon />} onClick={onNew} sx={{ alignSelf: { xs: 'stretch', sm: 'center' } }}>Nueva clienta</Button></Stack><TextField value={search} onChange={(e) => onSearch(e.target.value)} placeholder="Buscar por nombre o teléfono" size="small" slotProps={{ input: { startAdornment: <InputAdornment position="start"><SearchRoundedIcon /></InputAdornment> } }} sx={{ maxWidth: 420 }} /><Grid container spacing={2}>{visible.map((client) => <Grid key={client.id} size={{ xs: 12, lg: 6 }}><ClientCard client={client} summary={getClientSummary(client.id, appointments, sales)} onSelect={onSelect} onEdit={onEdit} onDelete={onDelete} /></Grid>)}</Grid></Stack>
}
