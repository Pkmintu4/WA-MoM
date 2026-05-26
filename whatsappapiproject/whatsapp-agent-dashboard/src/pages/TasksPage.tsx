import { useMemo } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { api } from '../lib/api'
import type { Task, TaskStatus } from '../lib/types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { Button } from '../components/ui/button'

const COLUMNS: { key: TaskStatus; label: string }[] = [
  { key: 'Draft', label: 'Draft' },
  { key: 'Sent_To_User', label: 'Sent to User' },
  { key: 'Done', label: 'Done' },
  { key: 'Blocked', label: 'Blocked' },
  { key: 'Overdue', label: 'Overdue' },
]

function Avatar({ name }: { name: string }) {
  const initials = name
    .split(' ')
    .slice(0, 2)
    .map((p) => p[0] ?? '')
    .join('')
    .toUpperCase()
  return (
    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-500/20 text-xs font-bold text-blue-300">
      {initials}
    </div>
  )
}

function TaskCard({ task, onMove }: { task: Task; onMove: (next: TaskStatus) => void }) {
  return (
    <div className="rounded-lg border border-slate-800 bg-slate-950/40 p-3">
      <div className="text-sm font-semibold text-slate-50">{task.masterSummary}</div>
      <div className="mt-1 flex items-center justify-between gap-2 text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <Avatar name={task.assignedTo.name} />
          <span className="truncate">{task.assignedTo.name}</span>
        </div>
        <span className="tabular-nums">{new Date(task.deadline).toLocaleDateString()}</span>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <Button variant="outline" size="sm" onClick={() => onMove('Draft')}>
          Draft
        </Button>
        <Button variant="outline" size="sm" onClick={() => onMove('Sent_To_User')}>
          Sent
        </Button>
        <Button variant="outline" size="sm" onClick={() => onMove('Done')}>
          Done
        </Button>
        <Button variant="outline" size="sm" onClick={() => onMove('Blocked')}>
          Blocked
        </Button>
        <Button variant="outline" size="sm" onClick={() => onMove('Overdue')}>
          Overdue
        </Button>
      </div>
    </div>
  )
}

export function TasksPage() {
  const qc = useQueryClient()
  const tasksQ = useQuery({ queryKey: ['tasks'], queryFn: api.getTasks })
  const tasks = tasksQ.data ?? []

  const setStatus = useMutation({
    mutationFn: ({ taskId, status }: { taskId: string; status: TaskStatus }) =>
      api.setTaskStatus(taskId, status),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['tasks'] })
      qc.invalidateQueries({ queryKey: ['logs'] })
    },
  })

  const byStatus = useMemo(() => {
    const map = new Map<TaskStatus, Task[]>()
    for (const c of COLUMNS) map.set(c.key, [])
    for (const t of tasks) (map.get(t.status) ?? map.get('Draft'))!.push(t)
    return map
  }, [tasks])

  return (
    <div className="space-y-3">
      <div>
        <h2 className="text-lg font-semibold text-slate-50">Task Engine</h2>
        <p className="text-sm text-slate-400">
          Kanban board with simulated state transitions (no heavy drag-and-drop library)
        </p>
      </div>

      <div className="overflow-x-auto">
        <div className="grid min-w-[1100px] grid-cols-5 gap-3">
          {COLUMNS.map((col) => (
            <Card key={col.key} className="border-slate-800 bg-slate-900/30">
              <CardHeader>
                <CardTitle className="text-sm">{col.label}</CardTitle>
                <CardDescription>{(byStatus.get(col.key) ?? []).length} tasks</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                {(byStatus.get(col.key) ?? []).map((t) => (
                  <TaskCard
                    key={t.id}
                    task={t}
                    onMove={(next) => setStatus.mutate({ taskId: t.id, status: next })}
                  />
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}

