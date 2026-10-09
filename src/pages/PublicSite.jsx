import { useMemo, useState } from 'react'
import {
  AppBar, Box, Button, Card, CardContent, Chip, Container, CssBaseline, Dialog,
  DialogActions, DialogContent, DialogTitle, Divider, Grid, IconButton, MenuItem,
  Stack, TextField, ThemeProvider, Toolbar, Typography,
} from '@mui/material'
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded'
import CalendarMonthRoundedIcon from '@mui/icons-material/CalendarMonthRounded'
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded'
import CloseRoundedIcon from '@mui/icons-material/CloseRounded'
import LoginRoundedIcon from '@mui/icons-material/LoginRounded'
import MenuRoundedIcon from '@mui/icons-material/MenuRounded'
import SpaRoundedIcon from '@mui/icons-material/SpaRounded'
import WhatsAppIcon from '@mui/icons-material/WhatsApp'
import heroImage from '../assets/lash-studio/hero-lash-studio.jpg'
import classicImage from '../assets/lash-studio/classic-lashes.jpg'
import volumeImage from '../assets/lash-studio/volume-lashes.jpg'
import { useStudioData } from '../hooks/useStudioData'
import { formatCurrency } from '../utils/currency'
import { createStudioTheme } from '../theme/theme'

const navItems = [['servicios', 'Servicios'], ['portafolio', 'Portafolio'], ['experiencia', 'Experiencia'], ['contacto', 'Contacto']]
const gallery = [
  { image: classicImage, title: 'Efecto clásico', note: 'Resultado natural y definido' },
  { image: volumeImage, title: 'Volumen suave', note: 'Textura ligera y elegante' },
  { image: heroImage, title: 'Aplicación profesional', note: 'Atención cuidadosa y personalizada' },
]
const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

export default function PublicSite({ onOpenAdmin }) {
  const { services } = useStudioData()
  const [bookingOpen, setBookingOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [form, setForm] = useState({ name: '', service: '', date: '', note: '' })
  const theme = useMemo(() => createStudioTheme('light'), [])
  const activeServices = services.filter((service) => service.active)

  const reserve = () => {
    const service = activeServices.find((item) => item.id === form.service)?.name || 'Por definir'
    const lines = [
      'Hola, deseo solicitar una cita en Lash Studio.',
      '',
      `Nombre: ${form.name}`,
      `Servicio: ${service}`,
      `Fecha preferida: ${form.date || 'Por definir'}`,
      `Notas: ${form.note || 'Sin notas'}`,
    ]
    window.open(`https://wa.me/?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener,noreferrer')
  }

  return <ThemeProvider theme={theme}><CssBaseline />
    <Box sx={{ bgcolor: '#fffafc', color: '#332832', overflow: 'hidden' }}>
      <PublicHeader menuOpen={menuOpen} setMenuOpen={setMenuOpen} onBooking={() => setBookingOpen(true)} onOpenAdmin={onOpenAdmin} />

      <Box component="main">
        <Box sx={{ minHeight: { xs: 'auto', md: '92vh' }, display: 'grid', alignItems: 'center', pt: { xs: 14, md: 11 }, pb: { xs: 8, md: 5 }, position: 'relative' }}>
          <Box sx={{ position: 'absolute', width: 420, height: 420, borderRadius: '50%', bgcolor: '#f2dce8', filter: 'blur(80px)', top: -100, left: -140, opacity: .7 }} />
          <Container maxWidth="lg" sx={{ position: 'relative' }}><Grid container spacing={{ xs: 5, md: 8 }} alignItems="center">
            <Grid size={{ xs: 12, md: 6 }}>
              <Chip label="Belleza que se siente como tú" color="primary" variant="outlined" sx={{ mb: 3, fontWeight: 700 }} />
              <Typography component="h1" sx={{ fontFamily: 'Georgia, serif', fontSize: { xs: '3.15rem', sm: '4.6rem', md: '5.4rem' }, lineHeight: .96, letterSpacing: '-.055em', maxWidth: 650 }}>Tu mirada, elevada con <Box component="span" sx={{ color: 'primary.main', fontStyle: 'italic' }}>delicadeza.</Box></Typography>
              <Typography color="text.secondary" sx={{ mt: 3, fontSize: { xs: '1.05rem', md: '1.2rem' }, lineHeight: 1.75, maxWidth: 550 }}>Diseños de pestañas personalizados para realzar tu belleza natural, en un espacio pensado para que disfrutes cada momento.</Typography>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 4 }}><Button size="large" variant="contained" startIcon={<CalendarMonthRoundedIcon />} onClick={() => setBookingOpen(true)}>Solicitar mi cita</Button><Button size="large" variant="outlined" onClick={() => scrollTo('portafolio')}>Ver trabajos</Button></Stack>
              <Stack direction="row" spacing={3} sx={{ mt: 5 }}><Box><Typography fontWeight={900} fontSize="1.35rem">100%</Typography><Typography variant="body2" color="text.secondary">Diseño personalizado</Typography></Box><Divider orientation="vertical" flexItem /><Box><Typography fontWeight={900} fontSize="1.35rem">Cita previa</Typography><Typography variant="body2" color="text.secondary">Atención dedicada</Typography></Box></Stack>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}><Box sx={{ position: 'relative', '&::before': { content: '""', position: 'absolute', inset: { xs: '12px -12px -12px 12px', md: '18px -18px -18px 18px' }, border: '1px solid #c996b5', borderRadius: '48% 48% 20px 20px' } }}><Box component="img" src={heroImage} alt="Aplicación profesional de extensiones de pestañas" sx={{ display: 'block', width: '100%', height: { xs: 420, sm: 540, md: 650 }, objectFit: 'cover', objectPosition: '58% center', borderRadius: '48% 48% 20px 20px', position: 'relative', boxShadow: '0 28px 70px rgba(74,42,62,.18)' }} /></Box></Grid>
          </Grid></Container>
        </Box>

        <Box id="servicios" sx={{ py: { xs: 9, md: 13 }, bgcolor: '#fff' }}><Container maxWidth="lg"><SectionHeading eyebrow="Nuestros servicios" title="Un estilo para cada mirada" text="Cada aplicación se adapta a tus facciones, tus preferencias y el resultado que deseas." /><Grid container spacing={2.5}>{activeServices.slice(0, 6).map((service, index) => <Grid key={service.id} size={{ xs: 12, sm: 6, md: 4 }}><Card variant="outlined" sx={{ height: '100%', borderColor: 'rgba(159,95,134,.18)', transition: '.25s', '&:hover': { transform: 'translateY(-6px)', boxShadow: '0 18px 46px rgba(90,55,75,.1)' } }}><CardContent sx={{ p: 3.5 }}><Stack direction="row" justifyContent="space-between" alignItems="flex-start"><Box sx={{ width: 46, height: 46, display: 'grid', placeItems: 'center', borderRadius: 3, bgcolor: index % 2 ? '#f4e9f0' : '#f8edf2', color: 'primary.main' }}><SpaRoundedIcon /></Box><Typography fontWeight={900} color="primary.main">{formatCurrency(service.price)}</Typography></Stack><Typography variant="h6" fontWeight={900} sx={{ mt: 3 }}>{service.name}</Typography><Typography color="text.secondary" sx={{ mt: 1, minHeight: 48 }}>{service.description}</Typography><Typography variant="caption" fontWeight={800} sx={{ display: 'block', mt: 2 }}>{service.duration} minutos</Typography></CardContent></Card></Grid>)}</Grid></Container></Box>

        <Box id="portafolio" sx={{ py: { xs: 9, md: 13 }, bgcolor: '#f8eef3' }}><Container maxWidth="lg"><SectionHeading eyebrow="Portafolio" title="Detalles que transforman" text="Imágenes demostrativas del tipo de resultado que puede mostrarse aquí. Sustitúyelas por fotografías reales del estudio." /><Grid container spacing={2}>{gallery.map((item, index) => <Grid key={item.title} size={{ xs: 12, md: index === 2 ? 12 : 6 }}><Box sx={{ position: 'relative', height: index === 2 ? { xs: 360, md: 430 } : { xs: 430, md: 560 }, borderRadius: 5, overflow: 'hidden', boxShadow: '0 22px 60px rgba(70,40,58,.12)' }}><Box component="img" src={item.image} alt={item.title} sx={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: index === 2 ? 'center 55%' : 'center' }} /><Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(transparent 55%, rgba(35,20,30,.75))' }} /><Box sx={{ position: 'absolute', left: 28, bottom: 24, color: '#fff' }}><Typography variant="h5" fontWeight={900}>{item.title}</Typography><Typography sx={{ opacity: .85 }}>{item.note}</Typography></Box><Chip label="Imagen demostrativa" size="small" sx={{ position: 'absolute', top: 18, right: 18, bgcolor: 'rgba(255,255,255,.9)' }} /></Box></Grid>)}</Grid></Container></Box>

        <Box id="experiencia" sx={{ py: { xs: 9, md: 13 }, bgcolor: '#fff' }}><Container maxWidth="lg"><Grid container spacing={{ xs: 6, md: 10 }} alignItems="center"><Grid size={{ xs: 12, md: 5 }}><Typography color="primary.main" fontWeight={900} textTransform="uppercase" letterSpacing={2} variant="overline">La experiencia</Typography><Typography variant="h2" sx={{ fontFamily: 'Georgia, serif', fontSize: { xs: '2.5rem', md: '3.6rem' }, mt: 1 }}>Tu momento de cuidado personal</Typography><Typography color="text.secondary" sx={{ mt: 2, lineHeight: 1.8 }}>Desde la elección del diseño hasta el cuidado posterior, cada paso busca un resultado cómodo, armonioso y pensado para ti.</Typography></Grid><Grid size={{ xs: 12, md: 7 }}><Grid container spacing={2}>{['Consulta y diseño personalizado', 'Aplicación cuidadosa', 'Materiales ligeros', 'Recomendaciones de cuidado'].map((text, index) => <Grid key={text} size={{ xs: 12, sm: 6 }}><Stack direction="row" spacing={2} sx={{ p: 2.5, borderRadius: 3, bgcolor: index % 2 ? '#fff8fb' : '#f8f1f5', height: '100%' }}><CheckCircleRoundedIcon color="primary" /><Typography fontWeight={750}>{text}</Typography></Stack></Grid>)}</Grid></Grid></Grid></Container></Box>

        <Box id="contacto" sx={{ py: { xs: 8, md: 11 }, bgcolor: '#342632', color: '#fff' }}><Container maxWidth="md" sx={{ textAlign: 'center' }}><AutoAwesomeRoundedIcon sx={{ color: '#e4b8d0', fontSize: 38 }} /><Typography variant="h2" sx={{ fontFamily: 'Georgia, serif', fontSize: { xs: '2.5rem', md: '4rem' }, mt: 2 }}>¿Lista para tu próxima mirada?</Typography><Typography sx={{ mt: 2, mb: 4, color: 'rgba(255,255,255,.72)', fontSize: '1.1rem' }}>Cuéntanos qué estilo te interesa y coordinaremos contigo la disponibilidad por WhatsApp.</Typography><Button size="large" variant="contained" startIcon={<WhatsAppIcon />} onClick={() => setBookingOpen(true)} sx={{ bgcolor: '#fff', color: '#4d3444', '&:hover': { bgcolor: '#f8eaf2' } }}>Solicitar cita</Button></Container></Box>
      </Box>

      <Box component="footer" sx={{ py: 4, bgcolor: '#241b23', color: 'rgba(255,255,255,.7)' }}><Container maxWidth="lg"><Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="space-between" alignItems="center"><Typography variant="body2">© {new Date().getFullYear()} Lash Studio · Atención con cita previa</Typography><Button color="inherit" size="small" startIcon={<LoginRoundedIcon />} onClick={onOpenAdmin}>Administración</Button></Stack></Container></Box>
    </Box>

    <Dialog open={bookingOpen} onClose={() => setBookingOpen(false)} fullWidth maxWidth="sm"><DialogTitle sx={{ pr: 7 }}>Solicita tu cita<IconButton onClick={() => setBookingOpen(false)} sx={{ position: 'absolute', right: 12, top: 12 }} aria-label="Cerrar"><CloseRoundedIcon /></IconButton></DialogTitle><DialogContent><Typography color="text.secondary" sx={{ mb: 3 }}>Completa tus preferencias. WhatsApp se abrirá con el mensaje listo para enviarlo.</Typography><Stack spacing={2}><TextField label="Tu nombre" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required /><TextField select label="Servicio" value={form.service} onChange={(event) => setForm({ ...form, service: event.target.value })} required>{activeServices.map((service) => <MenuItem key={service.id} value={service.id}>{service.name} · {formatCurrency(service.price)}</MenuItem>)}</TextField><TextField label="Fecha preferida" type="date" value={form.date} onChange={(event) => setForm({ ...form, date: event.target.value })} slotProps={{ inputLabel: { shrink: true } }} /><TextField label="Notas o estilo que buscas" value={form.note} onChange={(event) => setForm({ ...form, note: event.target.value })} multiline minRows={3} /></Stack></DialogContent><DialogActions sx={{ p: 3, pt: 1 }}><Button onClick={() => setBookingOpen(false)}>Cancelar</Button><Button variant="contained" startIcon={<WhatsAppIcon />} disabled={!form.name || !form.service} onClick={reserve}>Continuar en WhatsApp</Button></DialogActions></Dialog>
  </ThemeProvider>
}

function PublicHeader({ menuOpen, setMenuOpen, onBooking, onOpenAdmin }) {
  return <AppBar position="fixed" elevation={0} color="transparent" sx={{ bgcolor: 'rgba(255,250,252,.88)', backdropFilter: 'blur(18px)', borderBottom: '1px solid', borderColor: 'rgba(159,95,134,.12)' }}><Container maxWidth="lg"><Toolbar disableGutters sx={{ minHeight: 76 }}><Stack direction="row" alignItems="center" spacing={1}><AutoAwesomeRoundedIcon color="primary" /><Typography variant="h6" fontWeight={900}>Lash Studio</Typography></Stack><Box sx={{ flexGrow: 1 }} /><Stack direction="row" spacing={0.5} sx={{ display: { xs: 'none', md: 'flex' } }}>{navItems.map(([id, label]) => <Button key={id} color="inherit" onClick={() => scrollTo(id)}>{label}</Button>)}</Stack><Button variant="contained" onClick={onBooking} sx={{ ml: 2, display: { xs: 'none', sm: 'inline-flex' } }}>Reservar cita</Button><IconButton onClick={() => setMenuOpen((value) => !value)} sx={{ ml: 1, display: { md: 'none' } }} aria-label="Abrir menú"><MenuRoundedIcon /></IconButton></Toolbar></Container>{menuOpen && <Box sx={{ display: { md: 'none' }, bgcolor: '#fffafc', borderTop: 1, borderColor: 'divider', p: 2 }}><Stack>{navItems.map(([id, label]) => <Button key={id} color="inherit" onClick={() => { scrollTo(id); setMenuOpen(false) }}>{label}</Button>)}<Button onClick={onOpenAdmin} startIcon={<LoginRoundedIcon />}>Administración</Button></Stack></Box>}</AppBar>
}

function SectionHeading({ eyebrow, title, text }) {
  return <Box sx={{ maxWidth: 680, mb: 6 }}><Typography color="primary.main" fontWeight={900} textTransform="uppercase" letterSpacing={2} variant="overline">{eyebrow}</Typography><Typography variant="h2" sx={{ fontFamily: 'Georgia, serif', fontSize: { xs: '2.5rem', md: '3.6rem' }, mt: 1 }}>{title}</Typography><Typography color="text.secondary" sx={{ mt: 1.5, fontSize: '1.05rem', lineHeight: 1.75 }}>{text}</Typography></Box>
}
