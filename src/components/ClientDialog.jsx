import { useState } from 'react'
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Stack, TextField, useMediaQuery, useTheme } from '@mui/material'
const emptyForm = { name: '', phone: '', email: '', notes: '' }

export default function ClientDialog({ open, client, onClose, onSave }) {
  const theme = useTheme(); const fullScreen = useMediaQuery(theme.breakpoints.down('sm')); const [form, setForm] = useState(() => client ? { ...client } : emptyForm); const [errors, setErrors] = useState({}); const [submitting, setSubmitting] = useState(false)
  const update = (field, value) => setForm((current) => ({ ...current, [field]: value }))
  const close = () => { setForm(emptyForm); setErrors({}); onClose() }
  const submit = (event) => { event.preventDefault(); const next = {}; if (!form.name.trim()) next.name = 'Ingresa el nombre'; if (!form.phone.trim()) next.phone = 'Ingresa el teléfono'; setErrors(next); if (Object.keys(next).length || submitting) return; setSubmitting(true); onSave(form) }
  return <Dialog open={open} onClose={close} fullScreen={fullScreen} fullWidth maxWidth="sm" slotProps={{ paper: { component: 'form', onSubmit: submit } }}><DialogTitle>{client ? 'Editar clienta' : 'Nueva clienta'}</DialogTitle><DialogContent><Stack spacing={2.5} mt={1}><TextField required error={Boolean(errors.name)} helperText={errors.name} label="Nombre completo" value={form.name} onChange={(e) => update('name', e.target.value)} /><TextField required error={Boolean(errors.phone)} helperText={errors.phone} label="Teléfono" value={form.phone} onChange={(e) => update('phone', e.target.value)} /><TextField label="Correo (opcional)" type="email" value={form.email} onChange={(e) => update('email', e.target.value)} /><TextField label="Notas" multiline minRows={3} value={form.notes} onChange={(e) => update('notes', e.target.value)} /></Stack></DialogContent><DialogActions sx={{ p: 3 }}><Button onClick={close} color="inherit">Cancelar</Button><Button type="submit" variant="contained" disabled={submitting}>{submitting ? 'Guardando…' : 'Guardar clienta'}</Button></DialogActions></Dialog>
}
