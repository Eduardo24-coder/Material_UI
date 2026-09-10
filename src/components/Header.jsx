import { AppBar, Avatar, Badge, Box, IconButton, Stack, Toolbar, Tooltip, Typography } from '@mui/material'
import NotificationsNoneRoundedIcon from '@mui/icons-material/NotificationsNoneRounded'
import LightModeRoundedIcon from '@mui/icons-material/LightModeRounded'
import DarkModeRoundedIcon from '@mui/icons-material/DarkModeRounded'
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded'

export default function Header({ mode, onToggleMode }) {
  return <AppBar position="fixed" color="inherit" elevation={0} sx={{ width: { md: 'calc(100% - 240px)' }, ml: { md: '240px' }, borderBottom: 1, borderColor: 'divider', bgcolor: (theme) => theme.palette.mode === 'light' ? 'rgba(255,255,255,.92)' : 'rgba(24,18,27,.92)', backdropFilter: 'blur(14px)' }}><Toolbar sx={{ minHeight: { xs: 64, md: 72 } }}><Stack direction="row" alignItems="center" spacing={1} sx={{ display: { md: 'none' } }}><AutoAwesomeRoundedIcon color="primary" /><Typography fontWeight={900}>Lash Studio</Typography></Stack><Box flexGrow={1} /><Tooltip title="Notificaciones"><IconButton><Badge variant="dot" color="primary"><NotificationsNoneRoundedIcon /></Badge></IconButton></Tooltip><Tooltip title={mode === 'light' ? 'Activar modo oscuro' : 'Activar modo claro'}><IconButton onClick={onToggleMode} aria-label="Cambiar tema">{mode === 'light' ? <DarkModeRoundedIcon /> : <LightModeRoundedIcon />}</IconButton></Tooltip><Avatar sx={{ ml: 1.5, width: 36, height: 36, bgcolor: 'secondary.main', fontSize: 14 }}>LS</Avatar></Toolbar></AppBar>
}
