import { useMemo, useState } from 'react'
import { Alert, Box, Button, Container, CssBaseline, Snackbar, ThemeProvider, Toolbar } from '@mui/material'
import StorefrontRoundedIcon from '@mui/icons-material/StorefrontRounded'
import Header from './components/Header'
import Navigation from './components/Navigation'
import AppointmentDialog from './components/AppointmentDialog'
import ClientDialog from './components/ClientDialog'
import ServiceDialog from './components/ServiceDialog'
import SaleDialog from './components/SaleDialog'
import SaleDetailDialog from './components/SaleDetailDialog'
import ClientDrawer from './components/ClientDrawer'
import ConfirmDialog from './components/ConfirmDialog'
import PaymentDialog from './components/PaymentDialog'
import DashboardPage from './pages/DashboardPage'
import AppointmentsPage from './pages/AppointmentsPage'
import ClientsPage from './pages/ClientsPage'
import ServicesPage from './pages/ServicesPage'
import SalesPage from './pages/SalesPage'
import { useStudioData } from './hooks/useStudioData'
import { createStudioTheme } from './theme/theme'

export default function AdminApp({ onOpenPublic }) {
  const studio = useStudioData()
  const { clients, services, appointments, sales } = studio
  const [currentPage, setCurrentPage] = useState('home')
  const [appointmentDialogOpen, setAppointmentDialogOpen] = useState(false)
  const [clientDialogOpen, setClientDialogOpen] = useState(false)
  const [serviceDialogOpen, setServiceDialogOpen] = useState(false)
  const [saleDialogOpen, setSaleDialogOpen] = useState(false)
  const [editingAppointment, setEditingAppointment] = useState(null)
  const [editingClient, setEditingClient] = useState(null)
  const [editingService, setEditingService] = useState(null)
  const [editingSale, setEditingSale] = useState(null)
  const [viewingSale, setViewingSale] = useState(null)
  const [selectedClient, setSelectedClient] = useState(null)
  const [finalizingAppointment, setFinalizingAppointment] = useState(null)
  const [confirmation, setConfirmation] = useState(null)
  const [clientSearch, setClientSearch] = useState('')
  const [appointmentStatus, setAppointmentStatus] = useState('Todos')
  const [notice, setNotice] = useState(null)
  const theme = useMemo(() => createStudioTheme(studio.settings.mode), [studio.settings.mode])

  const notify = (message, severity = 'success') => setNotice({ message, severity })
  const openEditor = (type, record = null) => {
    if (type === 'appointment') { setEditingAppointment(record); setAppointmentDialogOpen(true) }
    if (type === 'client') { setEditingClient(record); setClientDialogOpen(true) }
    if (type === 'service') { setEditingService(record); setServiceDialogOpen(true) }
    if (type === 'sale') { setEditingSale(record); setSaleDialogOpen(true) }
  }

  const requestDelete = (type, item) => setConfirmation({
    type,
    item,
    message: `¿Seguro que deseas eliminar ${item.name || 'este registro'}? Esta acción no se puede deshacer.`,
  })

  const confirmDelete = () => {
    const { type, item } = confirmation
    let deleted = true
    if (type === 'client') deleted = studio.deleteClient(item.id)
    if (type === 'service') deleted = studio.deleteService(item.id)
    if (type === 'appointment') studio.deleteAppointment(item.id)
    if (type === 'sale') studio.deleteSale(item.id)
    if (deleted) notify('Registro eliminado correctamente.')
    else notify('No se puede eliminar el servicio porque tiene citas o ventas relacionadas.', 'warning')
    if (type === 'client') setSelectedClient(null)
    setConfirmation(null)
  }

  const pages = {
    home: <DashboardPage appointments={appointments} sales={sales} clients={clients} services={services} />,
    appointments: <AppointmentsPage appointments={appointments} clients={clients} services={services} statusFilter={appointmentStatus} onStatusFilter={setAppointmentStatus} onNew={() => openEditor('appointment')} onEdit={(item) => openEditor('appointment', item)} onDelete={(item) => requestDelete('appointment', item)} onStatus={(id, status) => { studio.changeAppointmentStatus(id, status); notify(`Cita marcada como ${status.toLowerCase()}.`) }} onFinalize={setFinalizingAppointment} />,
    clients: <ClientsPage clients={clients} appointments={appointments} sales={sales} search={clientSearch} onSearch={setClientSearch} onSelect={setSelectedClient} onNew={() => openEditor('client')} onEdit={(item) => openEditor('client', item)} onDelete={(item) => requestDelete('client', item)} />,
    services: <ServicesPage services={services} onNew={() => openEditor('service')} onEdit={(item) => openEditor('service', item)} onToggle={(id) => { studio.toggleService(id); notify('Estado del servicio actualizado.') }} onDelete={(item) => requestDelete('service', item)} />,
    sales: <SalesPage sales={sales} clients={clients} services={services} onNew={() => openEditor('sale')} onView={setViewingSale} onEdit={(item) => openEditor('sale', item)} onDelete={(item) => requestDelete('sale', item)} />,
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', minHeight: '100vh' }}>
        <Header mode={studio.settings.mode} onToggleMode={() => studio.setMode(studio.settings.mode === 'light' ? 'dark' : 'light')} />
        <Navigation currentPage={currentPage} onChange={setCurrentPage} />
        <Box component="main" sx={{ flexGrow: 1, minWidth: 0, pb: { xs: 11, md: 5 } }}>
          <Toolbar sx={{ minHeight: { xs: 64, md: 72 } }} />
          <Container maxWidth="xl" sx={{ px: { xs: 2, sm: 3, lg: 4 }, py: { xs: 3, md: 4 } }}>
            <Button onClick={onOpenPublic} startIcon={<StorefrontRoundedIcon />} sx={{ mb: 2 }}>Ver sitio público</Button>
            {pages[currentPage]}
          </Container>
        </Box>
      </Box>

      {appointmentDialogOpen && <AppointmentDialog open appointment={editingAppointment} clients={clients} services={services} onClose={() => setAppointmentDialogOpen(false)} onSave={(item) => { studio.saveAppointment(item); setAppointmentDialogOpen(false); notify(editingAppointment ? 'Cita actualizada.' : 'Cita guardada.') }} />}
      {clientDialogOpen && <ClientDialog open client={editingClient} onClose={() => setClientDialogOpen(false)} onSave={(item) => { const saved = studio.saveClient(item); if (selectedClient?.id === saved.id) setSelectedClient(saved); setClientDialogOpen(false); notify(editingClient ? 'Clienta actualizada.' : 'Clienta guardada.') }} />}
      {serviceDialogOpen && <ServiceDialog open service={editingService} onClose={() => setServiceDialogOpen(false)} onSave={(item) => { studio.saveService(item); setServiceDialogOpen(false); notify(editingService ? 'Servicio actualizado.' : 'Servicio guardado.') }} />}
      {saleDialogOpen && <SaleDialog open sale={editingSale} clients={clients} services={services} onClose={() => setSaleDialogOpen(false)} onSave={(item) => { studio.saveSale(item); setSaleDialogOpen(false); notify(editingSale ? 'Venta actualizada.' : 'Venta registrada.') }} />}
      <ClientDrawer client={selectedClient} appointments={appointments} sales={sales} services={services} onClose={() => setSelectedClient(null)} onEdit={(item) => openEditor('client', item)} onDelete={(item) => requestDelete('client', item)} />
      {finalizingAppointment && <PaymentDialog appointment={finalizingAppointment} client={clients.find((item) => item.id === finalizingAppointment.clientId)} service={services.find((item) => item.id === finalizingAppointment.serviceId)} onClose={() => setFinalizingAppointment(null)} onConfirm={(method) => { studio.finalizeAppointment(finalizingAppointment.id, method); setFinalizingAppointment(null); notify('Cita finalizada y venta creada.') }} />}
      <SaleDetailDialog sale={viewingSale} client={clients.find((item) => item.id === viewingSale?.clientId)} service={services.find((item) => item.id === viewingSale?.serviceId)} onClose={() => setViewingSale(null)} />
      <ConfirmDialog open={Boolean(confirmation)} message={confirmation?.message} onClose={() => setConfirmation(null)} onConfirm={confirmDelete} />
      <Snackbar open={Boolean(notice)} autoHideDuration={3200} onClose={() => setNotice(null)} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }} sx={{ bottom: { xs: 82, md: 24 } }}>
        <Alert severity={notice?.severity || 'success'} variant="filled" onClose={() => setNotice(null)}>{notice?.message}</Alert>
      </Snackbar>
    </ThemeProvider>
  )
}
