import { addDays } from '../utils/dates'

export const initialSales = [
  { id: 'sale-1', clientId: 'client-sofia', serviceId: 'service-classic', appointmentId: 'appointment-past-1', date: addDays(-12), total: 350, paymentMethod: 'Efectivo', status: 'Completada' },
  { id: 'sale-2', clientId: 'client-camila', serviceId: 'service-volume', appointmentId: null, date: addDays(-5), total: 500, paymentMethod: 'Transferencia', status: 'Completada' },
]
