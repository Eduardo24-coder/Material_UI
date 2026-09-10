import { Chip } from '@mui/material'

const statusColors = {
  Pendiente: 'warning', Confirmada: 'info', Finalizada: 'success', Cancelada: 'error', Completada: 'success',
}

export default function StatusChip({ status, size = 'small' }) {
  return <Chip label={status} color={statusColors[status] || 'default'} size={size} sx={{ fontWeight: 700 }} />
}
