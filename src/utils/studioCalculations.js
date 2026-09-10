import { currentMonth, sortAppointments, toISODate } from './dates'

export function getClientSummary(clientId, appointments, sales) {
  const completed = appointments.filter((item) => item.clientId === clientId && item.status === 'Finalizada')
  const upcoming = sortAppointments(appointments.filter((item) => item.clientId === clientId && new Date(`${item.date}T${item.time}`).getTime() >= Date.now() && !['Finalizada', 'Cancelada'].includes(item.status)))
  const lastVisit = completed.map((item) => item.date).sort().at(-1) || 'Sin visitas'
  return {
    totalVisits: completed.length,
    lastVisit,
    nextAppointment: upcoming[0]?.date || 'Sin cita',
    totalSpent: sales.filter((item) => item.clientId === clientId && item.status === 'Completada').reduce((sum, item) => sum + item.total, 0),
  }
}

export function getDashboardStats(appointments, sales) {
  const today = toISODate()
  const month = currentMonth()
  const todayAppointments = sortAppointments(appointments.filter((item) => item.date === today && item.status !== 'Cancelada'))
  const todaySales = sales.filter((item) => item.date === today && item.status === 'Completada')
  const monthSales = sales.filter((item) => item.date.startsWith(month) && item.status === 'Completada')
  const future = sortAppointments(appointments.filter((item) => new Date(`${item.date}T${item.time}`).getTime() >= Date.now() && !['Finalizada', 'Cancelada'].includes(item.status)))
  return {
    today,
    todayAppointments,
    attendedToday: appointments.filter((item) => item.date === today && item.status === 'Finalizada').length,
    todayIncome: todaySales.reduce((sum, item) => sum + item.total, 0),
    monthIncome: monthSales.reduce((sum, item) => sum + item.total, 0),
    monthSalesCount: monthSales.length,
    nextAppointment: future[0] || null,
    upcoming: future.slice(0, 3),
  }
}
