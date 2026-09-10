import { Avatar, Box, Button, Card, CardActions, CardContent, Stack, Typography } from '@mui/material'
import AccessTimeRoundedIcon from '@mui/icons-material/AccessTimeRounded'
import StatusChip from './StatusChip'
import { formatCurrency } from '../utils/currency'
import { formatDate } from '../utils/dates'

export default function AppointmentCard({ appointment, client, service, onEdit, onDelete, onStatus, onFinalize }) {
  const canConfirm = appointment.status === 'Pendiente'
  const canFinalize = appointment.status === 'Confirmada'
  const canCancel = ['Pendiente', 'Confirmada'].includes(appointment.status)
  return <Card variant="outlined"><CardContent><Stack direction="row" spacing={1.5} alignItems="flex-start"><Avatar sx={{ bgcolor: 'primary.light' }}>{client?.name?.charAt(0) || '?'}</Avatar><Box flexGrow={1} minWidth={0}><Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" gap={1}><Box><Typography fontWeight={800}>{client?.name || 'Clienta eliminada'}</Typography><Typography variant="body2" color="text.secondary">{service?.name || 'Servicio no disponible'}</Typography></Box><Box><StatusChip status={appointment.status} /></Box></Stack><Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" mt={2} gap={1}><Typography variant="body2" color="text.secondary" display="flex" alignItems="center" gap={0.5}><AccessTimeRoundedIcon fontSize="small" />{formatDate(appointment.date)} · {appointment.time}</Typography><Typography fontWeight={800}>{formatCurrency(appointment.price)}</Typography></Stack></Box></Stack></CardContent>{onEdit && <CardActions sx={{ px: 2, pb: 2, pt: 0, flexWrap: 'wrap', gap: 1 }}><Button size="small" onClick={() => onEdit(appointment)}>Editar</Button>{canConfirm && <Button size="small" variant="outlined" onClick={() => onStatus(appointment.id, 'Confirmada')}>Confirmar</Button>}{canFinalize && <Button size="small" variant="contained" color="success" onClick={() => onFinalize(appointment)}>Finalizar</Button>}{canCancel && <Button size="small" color="warning" onClick={() => onStatus(appointment.id, 'Cancelada')}>Cancelar cita</Button>}<Button size="small" color="error" onClick={() => onDelete(appointment)}>Eliminar</Button></CardActions>}</Card>
}
