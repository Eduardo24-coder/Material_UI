import { Button, Card, CardActions, CardContent, Stack, Typography } from '@mui/material'
import StatusChip from './StatusChip'
import { formatCurrency } from '../utils/currency'
import { formatDate } from '../utils/dates'

export default function SaleCard({ sale, client, service, onView, onEdit, onDelete }) {
  return <Card variant="outlined"><CardContent><Stack direction="row" justifyContent="space-between" gap={1}><Stack><Typography fontWeight={800}>{client?.name || 'Clienta no disponible'}</Typography><Typography variant="body2" color="text.secondary">{service?.name || 'Servicio no disponible'}</Typography></Stack><StatusChip status={sale.status} /></Stack><Stack direction="row" justifyContent="space-between" mt={2}><Typography color="text.secondary">{formatDate(sale.date)} · {sale.paymentMethod}</Typography><Typography fontWeight={850}>{formatCurrency(sale.total)}</Typography></Stack></CardContent><CardActions sx={{ px: 2, pb: 2, pt: 0 }}><Button onClick={() => onView(sale)}>Detalle</Button><Button onClick={() => onEdit(sale)}>Editar</Button><Button color="error" onClick={() => onDelete(sale)}>Eliminar</Button></CardActions></Card>
}
