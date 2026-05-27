import React from 'react'

const STYLES: Record<string, string> = {
  Pending: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
  'On-Time Completed': 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
  Overdue: 'bg-red-500/20 text-red-300 border-red-500/40',
}

export default function TaskStatusBadge({ status }: { status: string }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${STYLES[status] ?? STYLES.Pending}`}
    >
      {status}
    </span>
  )
}
