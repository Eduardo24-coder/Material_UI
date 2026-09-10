const pad = (value) => String(value).padStart(2, '0')

export function toISODate(date = new Date()) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

export function addDays(days, base = new Date()) {
  const date = new Date(base)
  date.setDate(date.getDate() + days)
  return toISODate(date)
}

export const currentMonth = () => toISODate().slice(0, 7)
export const appointmentTimestamp = (item) => `${item.date}T${item.time || '00:00'}`
export const sortAppointments = (items) => [...items].sort((a, b) => appointmentTimestamp(a).localeCompare(appointmentTimestamp(b)))

export function formatDate(value) {
  if (!value || value === 'Sin visitas' || value === 'Sin cita') return value || '—'
  return new Intl.DateTimeFormat('es-GT', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(`${value}T12:00:00`))
}
