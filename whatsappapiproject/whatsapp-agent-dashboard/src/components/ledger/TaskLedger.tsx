import React from 'react'
import { Database } from 'lucide-react'
import TaskRow from './TaskRow'

export default function TaskLedger({ tasks }: { tasks: any[] }) {
  return (
    <section className="flex flex-1 flex-col rounded-2xl border border-slate-700/80 bg-slate-900/60 p-5 shadow-lg shadow-slate-950/40">
      <div className="mb-4 flex items-center gap-3">
        <div className="rounded-lg bg-emerald-500/20 p-2 text-emerald-400">
          <Database className="h-5 w-5" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-white">Central Task Ledger</h2>
          <p className="text-sm text-slate-400">Database state — live tracking records</p>
        </div>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto pr-1">
        {tasks.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-700 py-12 text-center text-sm text-slate-500">
            No tasks in ledger. Dispatch meeting minutes to populate.
          </p>
        ) : (
          tasks.map((task) => <TaskRow key={task.id} task={task} />)
        )}
      </div>
    </section>
  )
}
