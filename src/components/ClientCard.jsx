import { Avatar, Button, Card, CardActions, CardContent, Chip, Stack, Typography } from '@mui/material'
import { formatCurrency } from '../utils/currency'
import { formatDate } from '../utils/dates'

export default function ClientCard({ client, summary, onSelect, onEdit, onDelete }) {
  return <Card variant="outlined"><CardContent><Stack direction="row" alignItems="center" spacing={2}><Avatar sx={{ bgcolor: 'secondary.main' }}>{client.name.charAt(0)}</Avatar><Stack flexGrow={1} minWidth={0}><Typography fontWeight={800}>{client.name}</Typography><Typography variant="body2" color="text.secondary">{client.phone}</Typography><Stack direction="row" spacing={1} mt={1} flexWrap="wrap" useFlexGap><Chip label={`${summary.totalVisits} visitas`} size="small" /><Chip label={`Próxima: ${formatDate(summary.nextAppointment)}`} size="small" variant="outlined" /><Chip label={formatCurrency(summary.totalSpent)} size="small" color="primary" variant="outlined" /></Stack></Stack></Stack></CardContent><CardActions sx={{ px: 2, pb: 2, pt: 0, flexWrap: 'wrap' }}><Button onClick={() => onSelect(client)}>Ver perfil</Button><Button onClick={() => onEdit(client)}>Editar</Button><Button color="error" onClick={() => onDelete(client)}>Eliminar</Button></CardActions></Card>
}
