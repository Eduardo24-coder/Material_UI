const formatter = new Intl.NumberFormat('es-GT', { style: 'currency', currency: 'GTQ', minimumFractionDigits: 0 })
export const formatCurrency = (value) => formatter.format(Number(value) || 0)
