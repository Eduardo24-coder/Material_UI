import { BottomNavigation, BottomNavigationAction, Box, Divider, Drawer, List, ListItemButton, ListItemIcon, ListItemText, Toolbar, Typography } from '@mui/material'
import HomeRoundedIcon from '@mui/icons-material/HomeRounded'
import CalendarMonthRoundedIcon from '@mui/icons-material/CalendarMonthRounded'
import PeopleAltRoundedIcon from '@mui/icons-material/PeopleAltRounded'
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded'
import PointOfSaleRoundedIcon from '@mui/icons-material/PointOfSaleRounded'

const items = [
  { id: 'home', label: 'Inicio', icon: <HomeRoundedIcon /> },
  { id: 'appointments', label: 'Citas', icon: <CalendarMonthRoundedIcon /> },
  { id: 'clients', label: 'Clientas', icon: <PeopleAltRoundedIcon /> },
  { id: 'services', label: 'Servicios', icon: <AutoAwesomeRoundedIcon /> },
  { id: 'sales', label: 'Ventas', icon: <PointOfSaleRoundedIcon /> },
]

export default function Navigation({ currentPage, onChange }) {
  return <><Drawer variant="permanent" sx={{ display: { xs: 'none', md: 'block' }, width: 240, flexShrink: 0, '& .MuiDrawer-paper': { width: 240, boxSizing: 'border-box', borderRightColor: 'divider' } }}><Toolbar><Typography variant="h6" fontWeight={900} color="primary">Lash Studio</Typography></Toolbar><Divider /><List sx={{ p: 1.5 }}>{items.map((item) => <ListItemButton key={item.id} selected={currentPage === item.id} onClick={() => onChange(item.id)} sx={{ borderRadius: 2, mb: 0.5 }}><ListItemIcon sx={{ minWidth: 42, color: currentPage === item.id ? 'primary.main' : 'inherit' }}>{item.icon}</ListItemIcon><ListItemText primary={item.label} slotProps={{ primary: { fontWeight: currentPage === item.id ? 800 : 600 } }} /></ListItemButton>)}</List></Drawer><Box sx={{ display: { xs: 'block', md: 'none' }, position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: (theme) => theme.zIndex.appBar, borderTop: 1, borderColor: 'divider' }}><BottomNavigation value={currentPage} onChange={(_, value) => onChange(value)} showLabels>{items.map((item) => <BottomNavigationAction key={item.id} value={item.id} label={item.label} icon={item.icon} sx={{ minWidth: 0, maxWidth: 'none', flex: '1 1 20%', px: 0, '& .MuiBottomNavigationAction-label': { fontSize: '0.65rem' } }} />)}</BottomNavigation></Box></>
}
