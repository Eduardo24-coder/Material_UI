import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from '@mui/material'

export default function ConfirmDialog({ open, title = 'Confirmar eliminación', message, onClose, onConfirm }) {
  return <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth><DialogTitle>{title}</DialogTitle><DialogContent><DialogContentText>{message}</DialogContentText></DialogContent><DialogActions sx={{ p: 2.5 }}><Button onClick={onClose} color="inherit">Cancelar</Button><Button onClick={onConfirm} color="error" variant="contained">Eliminar</Button></DialogActions></Dialog>
}
