export const typeset = (text) => text.replaceAll('->', 'to').replaceAll('+/-', '±')

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const toMonthIndex = (label) => {
  if (label === 'Present') {
    const now = new Date()
    return now.getFullYear() * 12 + now.getMonth()
  }
  const [month, year] = label.split(' ')
  return Number(year) * 12 + MONTHS.indexOf(month)
}

// 'Mar 2026 - Jul 2026' to month indexes, with the end month included.
export const parsePeriod = (period) => {
  const [start, end] = period.split(' - ')
  return { start: toMonthIndex(start), end: toMonthIndex(end) + 1, ongoing: end === 'Present' }
}
