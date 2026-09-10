import { usePersistentState } from './usePersistentState'
import { initialClients } from '../data/clients'
import { initialServices } from '../data/services'
import { initialAppointments } from '../data/appointments'
import { initialSales } from '../data/sales'
import { createId } from '../utils/ids'

const STORE = 'lash-studio-v1'

export function useStudioData() {
  const [clients, setClients] = usePersistentState(`${STORE}:clients`, initialClients)
  const [services, setServices] = usePersistentState(`${STORE}:services`, initialServices)
  const [appointments, setAppointments] = usePersistentState(`${STORE}:appointments`, initialAppointments)
  const [sales, setSales] = usePersistentState(`${STORE}:sales`, initialSales)
  const [settings, setSettings] = usePersistentState(`${STORE}:settings`, { mode: 'light' })

  const saveClient = (client) => {
    const record = { ...client, id: client.id || createId() }
    setClients((items) => client.id ? items.map((item) => item.id === client.id ? record : item) : [record, ...items])
    return record
  }

  const deleteClient = (id) => {
    setClients((items) => items.filter((item) => item.id !== id))
    setAppointments((items) => items.filter((item) => item.clientId !== id))
    setSales((items) => items.filter((item) => item.clientId !== id))
    return true
  }

  const saveService = (service) => {
    const record = { ...service, id: service.id || createId(), duration: Number(service.duration), price: Number(service.price) }
    setServices((items) => service.id ? items.map((item) => item.id === service.id ? record : item) : [record, ...items])
    return record
  }

  const toggleService = (id) => setServices((items) => items.map((item) => item.id === id ? { ...item, active: !item.active } : item))

  const deleteService = (id) => {
    if (appointments.some((item) => item.serviceId === id) || sales.some((item) => item.serviceId === id)) return false
    setServices((items) => items.filter((item) => item.id !== id))
    return true
  }

  const saveAppointment = (appointment) => {
    const record = { ...appointment, id: appointment.id || createId(), price: Number(appointment.price), status: appointment.status || 'Pendiente' }
    setAppointments((items) => appointment.id ? items.map((item) => item.id === appointment.id ? record : item) : [record, ...items])
    if (appointment.id && appointment.status === 'Finalizada') {
      setSales((items) => items.map((sale) => sale.appointmentId === appointment.id ? { ...sale, clientId: record.clientId, serviceId: record.serviceId, date: record.date, total: record.price } : sale))
    }
    return record
  }

  const deleteAppointment = (id) => {
    setAppointments((items) => items.filter((item) => item.id !== id))
    setSales((items) => items.filter((item) => item.appointmentId !== id))
  }

  const changeAppointmentStatus = (id, status) => {
    setAppointments((items) => items.map((item) => item.id === id ? { ...item, status } : item))
  }

  const finalizeAppointment = (id, paymentMethod) => {
    const appointment = appointments.find((item) => item.id === id)
    if (!appointment) return false
    setAppointments((items) => items.map((item) => item.id === id ? { ...item, status: 'Finalizada' } : item))
    setSales((items) => {
      if (items.some((sale) => sale.appointmentId === id)) return items
      return [{ id: createId(), clientId: appointment.clientId, serviceId: appointment.serviceId, appointmentId: id, date: appointment.date, total: appointment.price, paymentMethod, status: 'Completada' }, ...items]
    })
    return true
  }

  const saveSale = (sale) => {
    const record = { ...sale, id: sale.id || createId(), appointmentId: sale.appointmentId || null, total: Number(sale.total), status: sale.status || 'Completada' }
    setSales((items) => sale.id ? items.map((item) => item.id === sale.id ? record : item) : [record, ...items])
    return record
  }

  const deleteSale = (id) => setSales((items) => items.filter((item) => item.id !== id))
  const setMode = (mode) => setSettings((current) => ({ ...current, mode }))

  return { clients, services, appointments, sales, settings, setMode, saveClient, deleteClient, saveService, toggleService, deleteService, saveAppointment, deleteAppointment, changeAppointmentStatus, finalizeAppointment, saveSale, deleteSale }
}
