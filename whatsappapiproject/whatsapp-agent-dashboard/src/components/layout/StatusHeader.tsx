import React from 'react'
import { Activity, MessageCircle, Wifi } from 'lucide-react'
import PulsingDot from '../ui/PulsingDot'
import MetricCard from '../ui/MetricCard'

export default function StatusHeader({ metrics }: { metrics: any }) {
  return (
    <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-6 px-6 py-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-violet-400">
              Agentic AI WhatsApp Workspace
            </p>
            <h1 className="text-xl font-bold text-white sm:text-2xl">
              Agentic WhatsApp PM Workspace
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1.5 text-sm font-medium text-emerald-300">
              <PulsingDot color="bg-emerald-400" />
              System Active
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/40 bg-blue-500/10 px-3 py-1.5 text-sm font-medium text-blue-300">
              <Wifi className="h-4 w-4" />
              API Connected
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:gap-4">
          <MetricCard label="Total Tasks" value={metrics.total} accent="text-white" />
          <MetricCard
            label="Completed On-Time"
            value={metrics.completedOnTime}
            accent="text-emerald-400"
          />
          <MetricCard label="Overdue Tasks" value={metrics.overdue} accent="text-red-400" />
          <MetricCard
            label="Active WhatsApp Chats"
            value={metrics.activeChats}
            accent="text-violet-400"
          />
        </div>
      </div>

      <div className="mx-auto flex max-w-[1600px] items-center gap-2 border-t border-slate-800/80 px-6 py-2 text-xs text-slate-500">
        <Activity className="h-3.5 w-3.5 text-emerald-500" />
        <span>Master parsing node online</span>
        <span className="text-slate-700">|</span>
        <MessageCircle className="h-3.5 w-3.5 text-violet-400" />
        <span>Slave agents listening on WhatsApp Business API</span>
      </div>
    </header>
  )
}
