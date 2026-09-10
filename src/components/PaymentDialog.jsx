import { useState } from 'react'
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, FormControl, InputLabel, MenuItem, Select, Stack, Typography } from '@mui/material'
import { formatCurrency } from '../utils/currency'

export default function PaymentDialog({ appointment, client, service, onClose, onConfirm }) {
  const [method, setMethod] = useState('Efectivo'); const [submitting, setSubmitting] = useState(false)
  const confirm = () => { if (submitting) return; setSubmitting(true); onConfirm(method) }
  return <Dialog open={Boolean(appointment)} onClose={onClose} fullWidth maxWidth="xs"><DialogTitle>Finalizar cita</DialogTitle><DialogContent><Stack spacing={2.5} mt={1}><Typography>Se registrará una venta para <strong>{client?.name}</strong> por el servicio <strong>{service?.name}</strong>.</Typography><Typography variant="h5" fontWeight={850}>{formatCurrency(appointment?.price)}</Typography><FormControl fullWidth><InputLabel>Método de pago</InputLabel><Select value={method} label="Método de pago" onChange={(e) => setMethod(e.target.value)}>{['Efectivo', 'Transferencia', 'Tarjeta'].map((item) => <MenuItem key={item} value={item}>{item}</MenuItem>)}</Select></FormControl></Stack></DialogContent><DialogActions sx={{ p: 2.5 }}><Button onClick={onClose} color="inherit">Cancelar</Button><Button onClick={confirm} variant="contained" color="success" disabled={submitting}>{submitting ? 'Finalizando…' : 'Finalizar y cobrar'}</Button></DialogActions></Dialog>
}
