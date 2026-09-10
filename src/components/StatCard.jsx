import { Avatar, Card, CardContent, Stack, Typography } from '@mui/material'

export default function StatCard({ title, value, caption, icon, color = 'primary' }) {
  return <Card variant="outlined" sx={{ height: '100%' }}><CardContent><Stack direction="row" justifyContent="space-between" alignItems="flex-start" gap={2}><Stack spacing={0.5}><Typography color="text.secondary" variant="body2" fontWeight={650}>{title}</Typography><Typography variant="h4" fontWeight={850}>{value}</Typography><Typography variant="caption" color="text.secondary">{caption}</Typography></Stack><Avatar sx={{ bgcolor: `${color}.main`, width: 44, height: 44 }}>{icon}</Avatar></Stack></CardContent></Card>
}
