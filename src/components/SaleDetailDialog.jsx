import { Dialog, DialogContent, DialogTitle, Divider, Stack, Typography, Button, DialogActions } from '@mui/material'
import { formatCurrency } from '../utils/currency'
import { formatDate } from '../utils/dates'

export default function SaleDetailDialog({ sale, client, service, onClose }) {
  return <Dialog open={Boolean(sale)} onClose={onClose} fullWidth maxWidth="xs"><DialogTitle>Detalle de venta</DialogTitle>{sale && <DialogContent><Stack spacing={1.5}><Typography><strong>Clienta:</strong> {client?.name}</Typography><Typography><strong>Servicio:</strong> {service?.name}</Typography><Typography><strong>Fecha:</strong> {formatDate(sale.date)}</Typography><Typography><strong>Método:</strong> {sale.paymentMethod}</Typography><Typography><strong>Origen:</strong> {sale.appointmentId ? 'Cita finalizada' : 'Registro manual'}</Typography><Divider /><Typography variant="h5" fontWeight={850}>{formatCurrency(sale.total)}</Typography></Stack></DialogContent>}<DialogActions><Button onClick={onClose}>Cerrar</Button></DialogActions></Dialog>
}
