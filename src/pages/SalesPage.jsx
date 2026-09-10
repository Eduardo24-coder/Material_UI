import { Box, Button, Grid, Stack, Typography } from '@mui/material'
import AddRoundedIcon from '@mui/icons-material/AddRounded'
import TodayRoundedIcon from '@mui/icons-material/TodayRounded'
import CalendarMonthRoundedIcon from '@mui/icons-material/CalendarMonthRounded'
import ReceiptLongRoundedIcon from '@mui/icons-material/ReceiptLongRounded'
import StatCard from '../components/StatCard'
import SaleCard from '../components/SaleCard'
import { currentMonth, sortAppointments, toISODate } from '../utils/dates'
import { formatCurrency } from '../utils/currency'
export default function SalesPage({ sales, clients, services, onNew, onView, onEdit, onDelete }) {
  const completed = sales.filter((item) => item.status === 'Completada'); const today = completed.filter((item) => item.date === toISODate()); const month = completed.filter((item) => item.date.startsWith(currentMonth())); const total = (items) => items.reduce((sum, item) => sum + item.total, 0); const average = month.length ? Math.round(total(month) / month.length) : 0; const ordered = sortAppointments(sales.map((item) => ({ ...item, time: '00:00' }))).reverse()
  return <Stack spacing={3}><Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ sm: 'center' }} gap={2}><Box><Typography variant="h4" fontWeight={900}>Ventas</Typography><Typography color="text.secondary">Control de servicios cobrados</Typography></Box><Button variant="contained" startIcon={<AddRoundedIcon />} onClick={onNew} sx={{ alignSelf: { xs: 'stretch', sm: 'center' } }}>Registrar venta</Button></Stack><Grid container spacing={2}><Grid size={{ xs: 12, sm: 4 }}><StatCard title="Ventas de hoy" value={formatCurrency(total(today))} caption={`${today.length} cobros`} icon={<TodayRoundedIcon />} /></Grid><Grid size={{ xs: 12, sm: 4 }}><StatCard title="Ventas del mes" value={formatCurrency(total(month))} caption={`${month.length} cobros`} icon={<CalendarMonthRoundedIcon />} color="success" /></Grid><Grid size={{ xs: 12, sm: 4 }}><StatCard title="Ticket promedio" value={formatCurrency(average)} caption="Mes actual" icon={<ReceiptLongRoundedIcon />} color="secondary" /></Grid></Grid><Typography variant="h6" fontWeight={850}>Historial reciente</Typography><Grid container spacing={2}>{ordered.map((sale) => <Grid key={sale.id} size={{ xs: 12, lg: 6 }}><SaleCard sale={sale} client={clients.find((item) => item.id === sale.clientId)} service={services.find((item) => item.id === sale.serviceId)} onView={onView} onEdit={onEdit} onDelete={onDelete} /></Grid>)}</Grid></Stack>
}
