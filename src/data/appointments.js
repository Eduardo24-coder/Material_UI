import { addDays, toISODate } from '../utils/dates'

export const initialAppointments = [
  { id: 'appointment-today-1', clientId: 'client-sofia', serviceId: 'service-retouch', date: toISODate(), time: '09:00', price: 225, status: 'Confirmada' },
  { id: 'appointment-today-2', clientId: 'client-mariana', serviceId: 'service-volume', date: toISODate(), time: '14:00', price: 500, status: 'Pendiente' },
  { id: 'appointment-next-1', clientId: 'client-valeria', serviceId: 'service-hybrid', date: addDays(2), time: '10:30', price: 425, status: 'Confirmada' },
  { id: 'appointment-next-2', clientId: 'client-camila', serviceId: 'service-classic', date: addDays(5), time: '16:00', price: 350, status: 'Pendiente' },
  { id: 'appointment-past-1', clientId: 'client-sofia', serviceId: 'service-classic', date: addDays(-12), time: '11:00', price: 350, status: 'Finalizada' },
]
