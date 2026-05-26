export function generateTaskId() {
  return Math.random().toString(16).slice(2, 8)
}

export function inferDomainFromText(text) {
  const lower = text.toLowerCase()
  if (/regulat|compliance|fda|iec|audit/.test(lower)) return 'Regulatory'
  if (/test|qa|regression|verify/.test(lower)) return 'Testing'
  if (/mechan|enclosure|tolerance|cad/.test(lower)) return 'Mechanical'
  if (/software|api|webhook|code|deploy/.test(lower)) return 'Software'
  if (/electr|pcb|emi|circuit|firmware/.test(lower)) return 'Electrical'
  return 'Software'
}

export function computeMetrics(tasks, activeChats) {
  const total = tasks.length
  const completedOnTime = tasks.filter((t) => t.status === 'On-Time Completed').length
  const overdue = tasks.filter((t) => t.status === 'Overdue').length
  return { total, completedOnTime, overdue, activeChats }
}

export function formatDeadline(iso) {
  return new Date(iso).toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  })
}
