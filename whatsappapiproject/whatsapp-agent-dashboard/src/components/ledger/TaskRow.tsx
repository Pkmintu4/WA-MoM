import React from 'react'
import { Calendar, User } from 'lucide-react'
import { DOMAINS } from '../../data/domainConfig'
import TaskStatusBadge from '../ui/TaskStatusBadge'
import { formatDeadline } from '../../utils/taskUtils'

export default function TaskRow({ task }: { task: any }) {
  const domain = DOMAINS[task.domain] ?? DOMAINS.Software
  const Icon = domain.icon

  return (
    <article className="grid gap-4 rounded-xl border border-slate-700/60 bg-slate-950/40 p-4 transition hover:border-slate-600/80 lg:grid-cols-[auto_1fr_auto] lg:items-start">
      <div className="flex items-start gap-3">
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${domain.bg} ${domain.border}`}
        >
          <Icon className={`h-5 w-5 ${domain.color}`} />
        </div>
        <div>
          <p className="font-mono text-xs text-slate-500">ID: {task.id}</p>
          <p className={`mt-0.5 text-sm font-semibold ${domain.color}`}>{task.domain}</p>
        </div>
      </div>

      <div className="min-w-0">
        <p className="text-sm leading-relaxed text-slate-200">{task.description}</p>
        <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <User className="h-3.5 w-3.5 text-violet-400" />
            {task.owner}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-blue-400" />
            {formatDeadline(task.deadline)}
          </span>
        </div>
      </div>

      <div className="flex lg:justify-end">
        <TaskStatusBadge status={task.status} />
      </div>
    </article>
  )
}
