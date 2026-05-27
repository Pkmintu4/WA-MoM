import React from 'react'
import { MessageSquare, Phone, Users } from 'lucide-react'
import PulsingDot from '../ui/PulsingDot'

function SessionBadge({ member }: { member: any }) {
  if (member.sessionState === 'active' && member.activeAgent) {
    return (
      <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/50 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
        <span className="pulse-ring inline-block h-2 w-2 rounded-full bg-emerald-400" />
        💬 {member.activeAgent}
      </span>
    )
  }

  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-slate-600 bg-slate-800/80 px-3 py-1 text-xs font-medium text-slate-400">
      Idle (Listen Mode)
    </span>
  )
}

export default function WhatsAppRouterPanel({ team }: { team: any[] }) {
  return (
    <section className="rounded-2xl border border-slate-700/80 bg-slate-900/60 p-5 shadow-lg shadow-slate-950/40">
      <div className="mb-4 flex items-center gap-3">
        <div className="rounded-lg bg-blue-500/20 p-2 text-blue-400">
          <Users className="h-5 w-5" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-white">Live WhatsApp Router Contexts</h2>
          <p className="text-sm text-slate-400">Active engineering team session states</p>
        </div>
      </div>

      <ul className="space-y-3">
        {team.map((member) => (
          <li
            key={member.id}
            className="flex flex-col gap-3 rounded-xl border border-slate-700/60 bg-slate-950/50 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="min-w-0">
              <p className="font-medium text-white">{member.name}</p>
              <p className="text-sm text-violet-300/90">{member.role}</p>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                <Phone className="h-3.5 w-3.5 shrink-0" />
                {member.phone}
              </p>
            </div>
            <SessionBadge member={member} />
          </li>
        ))}
      </ul>

      <div className="mt-4 flex items-center gap-2 rounded-lg border border-slate-700/50 bg-slate-950/40 px-3 py-2 text-xs text-slate-500">
        <MessageSquare className="h-3.5 w-3.5 text-blue-400" />
        Router multiplexing {team.filter((m) => m.sessionState === 'active').length} active
        sessions
      </div>
    </section>
  )
}
