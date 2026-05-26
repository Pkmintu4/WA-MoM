import { useMemo, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { ChevronDown, Loader2, Sparkles } from 'lucide-react'
import * as Collapsible from '@radix-ui/react-collapsible'
import { api } from '../lib/api'
import type { Task, User } from '../lib/types'
import { Button } from '../components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'

function Textarea({
  value,
  onChange,
  placeholder,
  disabled,
}: {
  value: string
  onChange: (v: string) => void
  placeholder?: string
  disabled?: boolean
}) {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      disabled={disabled}
      placeholder={placeholder}
      className="min-h-[360px] w-full resize-y rounded-lg border border-slate-800 bg-slate-950/60 p-3 text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/40 disabled:opacity-60"
    />
  )
}

function FieldLabel({ children }: { children: string }) {
  return <div className="mb-1 text-xs font-semibold uppercase tracking-widest text-slate-500">{children}</div>
}

function Select({
  value,
  onChange,
  options,
}: {
  value: string
  onChange: (v: string) => void
  options: { value: string; label: string }[]
}) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-10 w-full appearance-none rounded-md border border-slate-800 bg-slate-950/60 px-3 pr-9 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 top-3 h-4 w-4 text-slate-500" />
    </div>
  )
}

function DateInput({ value, onChange }: { value: string; onChange: (iso: string) => void }) {
  const date = value ? new Date(value) : new Date()
  const ymd = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()))
    .toISOString()
    .slice(0, 10)

  return (
    <input
      type="date"
      value={ymd}
      onChange={(e) => {
        const next = new Date(e.target.value + 'T17:00:00Z').toISOString()
        onChange(next)
      }}
      className="h-10 w-full rounded-md border border-slate-800 bg-slate-950/60 px-3 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
    />
  )
}

function StageLine({ active, children }: { active: boolean; children: string }) {
  return (
    <div className="flex items-center gap-2 text-sm">
      <span className={active ? 'h-2 w-2 rounded-full bg-purple-400 animate-pulse' : 'h-2 w-2 rounded-full bg-slate-700'} />
      <span className={active ? 'text-slate-100' : 'text-slate-500'}>{children}</span>
    </div>
  )
}

function TaskEditorCard({
  task,
  users,
  onChange,
}: {
  task: Task
  users: User[]
  onChange: (patch: Partial<Task>) => void
}) {
  const userOptions = users.map((u) => ({ value: u.id, label: `${u.name} • ${u.department}` }))

  return (
    <Card className="border-slate-800 bg-slate-950/40">
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <CardTitle className="truncate text-base">{task.masterSummary}</CardTitle>
            <CardDescription>
              <span className="font-mono text-xs text-slate-500">id: {task.id}</span>
              <span className="mx-2 text-slate-700">|</span>
              <span className="rounded-full bg-blue-500/15 px-2 py-0.5 text-xs font-semibold text-blue-400">
                {task.department}
              </span>
              <span className="ml-2 rounded-full bg-purple-500/15 px-2 py-0.5 text-xs font-semibold text-purple-400">
                AI: {task.handlingAgent}
              </span>
            </CardDescription>
          </div>
          <span className="rounded-full bg-slate-700/40 px-2 py-0.5 text-xs font-semibold text-slate-200">
            {task.status}
          </span>
        </div>
      </CardHeader>
      <CardContent className="grid gap-3 md:grid-cols-3">
        <div>
          <FieldLabel>Assigned To</FieldLabel>
          <Select
            value={task.assignedTo.id}
            onChange={(id) => {
              const u = users.find((x) => x.id === id)
              if (u) onChange({ assignedTo: u, department: u.department })
            }}
            options={userOptions}
          />
        </div>
        <div>
          <FieldLabel>Deadline</FieldLabel>
          <DateInput value={task.deadline} onChange={(deadline) => onChange({ deadline })} />
        </div>
        <div className="md:col-span-1">
          <FieldLabel>Department</FieldLabel>
          <div className="flex h-10 items-center rounded-md border border-slate-800 bg-slate-950/30 px-3 text-sm text-slate-200">
            {task.department}
          </div>
        </div>

        <div className="md:col-span-3">
          <Collapsible.Root>
            <div className="flex items-center justify-between">
              <FieldLabel>Slave Output</FieldLabel>
              <Collapsible.Trigger asChild>
                <Button variant="ghost" size="sm" className="text-slate-300">
                  Toggle
                </Button>
              </Collapsible.Trigger>
            </div>
            <Collapsible.Content>
              <textarea
                value={task.slaveOutput}
                onChange={(e) => onChange({ slaveOutput: e.target.value })}
                className="mt-1 min-h-[140px] w-full resize-y rounded-lg border border-slate-800 bg-slate-950/60 p-3 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-purple-500/35"
              />
            </Collapsible.Content>
          </Collapsible.Root>
        </div>
      </CardContent>
    </Card>
  )
}

export function WorkbenchPage() {
  const qc = useQueryClient()
  const usersQ = useQuery({ queryKey: ['users'], queryFn: api.getUsers })
  const users = usersQ.data ?? []

  const [rawMom, setRawMom] = useState('')
  const [stage, setStage] = useState<'idle' | 'master' | 'rag' | 'done'>('idle')
  const [draftTasks, setDraftTasks] = useState<Task[]>([])

  const extraction = useMutation({
    mutationFn: () => api.runAiExtraction(rawMom),
    onMutate: () => {
      setStage('master')
      setDraftTasks([])
      window.setTimeout(() => setStage('rag'), 1100)
    },
    onSuccess: (res) => {
      setDraftTasks(res.extractedTasks)
      setStage('done')
      qc.invalidateQueries({ queryKey: ['meetings'] })
      qc.invalidateQueries({ queryKey: ['logs'] })
    },
    onError: () => {
      setStage('idle')
    },
  })

  const updateTask = useMutation({
    mutationFn: ({ taskId, patch }: { taskId: string; patch: Partial<Task> }) =>
      api.updateTask(taskId, patch),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['tasks'] })
    },
  })

  const approve = useMutation({
    mutationFn: (taskIds: string[]) => api.approveAndDispatch(taskIds),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['tasks'] })
      qc.invalidateQueries({ queryKey: ['logs'] })
    },
  })

  const canRun = rawMom.trim().length > 20 && !extraction.isPending

  const stageActive = useMemo(() => {
    return {
      master: stage === 'master' || stage === 'rag' || stage === 'done',
      rag: stage === 'rag' || stage === 'done',
    }
  }, [stage])

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
      <Card className="border-slate-800 bg-slate-900/30">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-purple-400" />
            AI Workbench — MoM Ingestion
          </CardTitle>
          <CardDescription>Twin Doorway input dock (desktop-friendly)</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <Textarea
            value={rawMom}
            onChange={setRawMom}
            disabled={extraction.isPending}
            placeholder={`Paste raw meeting minutes here...\n- Priya: update IEC 62304 docs before audit.\n- Rahul: run regression across routing matrix.\n- Sofia: add webhook retry + redelivery queue.`}
          />

          <div className="flex items-center justify-between gap-3">
            <Button
              variant="ai"
              className="min-w-[220px]"
              disabled={!canRun}
              onClick={() => extraction.mutate()}
            >
              {extraction.isPending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Running extraction...
                </>
              ) : (
                'Run AI Extraction'
              )}
            </Button>

            <div className="space-y-1 rounded-lg border border-slate-800 bg-slate-950/40 px-3 py-2">
              <StageLine active={stageActive.master}>Master Agent parsing...</StageLine>
              <StageLine active={stageActive.rag}>Regulatory Slave querying RAG...</StageLine>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex min-h-0 flex-col gap-3">
        <Card className="border-slate-800 bg-slate-900/30">
          <CardHeader>
            <CardTitle>Extraction Preview</CardTitle>
            <CardDescription>Human-in-the-loop review before WhatsApp dispatch</CardDescription>
          </CardHeader>
          <CardContent className="min-h-[260px] space-y-3">
            {extraction.isPending ? (
              <div className="space-y-2">
                <div className="h-16 animate-pulse rounded-lg bg-slate-800/40" />
                <div className="h-16 animate-pulse rounded-lg bg-slate-800/35" />
                <div className="h-16 animate-pulse rounded-lg bg-slate-800/30" />
                <div className="text-xs text-slate-500">Master Agent parsing… preparing task cards…</div>
              </div>
            ) : draftTasks.length === 0 ? (
              <div className="rounded-lg border border-dashed border-slate-800 p-10 text-center text-sm text-slate-500">
                No extracted tasks yet. Run AI Extraction to populate this pane.
              </div>
            ) : (
              draftTasks.map((t) => (
                <TaskEditorCard
                  key={t.id}
                  task={t}
                  users={users}
                  onChange={(patch) => {
                    setDraftTasks((prev) => prev.map((x) => (x.id === t.id ? { ...x, ...patch } : x)))
                    updateTask.mutate({ taskId: t.id, patch })
                  }}
                />
              ))
            )}
          </CardContent>
        </Card>

        <div className="sticky bottom-4">
          <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3 backdrop-blur">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="text-xs text-slate-400">
                {draftTasks.length > 0
                  ? `${draftTasks.length} tasks ready for review`
                  : 'Paste MoM → extract → review → dispatch'}
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="secondary"
                  disabled={draftTasks.length === 0}
                  onClick={() => {
                    qc.invalidateQueries({ queryKey: ['tasks'] })
                    qc.invalidateQueries({ queryKey: ['logs'] })
                  }}
                >
                  Save as Draft
                </Button>
                <Button
                  variant="default"
                  disabled={draftTasks.length === 0 || approve.isPending}
                  onClick={() => approve.mutate(draftTasks.map((t) => t.id))}
                >
                  {approve.isPending ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Dispatching...
                    </>
                  ) : (
                    'Approve & Dispatch via WhatsApp'
                  )}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

