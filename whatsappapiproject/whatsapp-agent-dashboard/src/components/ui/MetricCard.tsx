import React from 'react'

type Props = {
  label: string
  value: React.ReactNode
  accent?: string
}

export default function MetricCard({ label, value, accent }: Props) {
  return (
    <div className="rounded-xl border border-slate-700/80 bg-slate-900/60 px-4 py-3 shadow-lg shadow-slate-950/40">
      <p className="text-xs font-medium uppercase tracking-wider text-slate-400">{label}</p>
      <p className={`mt-1 text-2xl font-bold tabular-nums ${accent}`}>{value}</p>
    </div>
  )
}
