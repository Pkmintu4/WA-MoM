import { useQuery } from '@tanstack/react-query'
import { Pie, PieChart, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis } from 'recharts'
import { api } from '../lib/api'
import type { Task } from '../lib/types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { WhatsAppRouterWidget } from '../widgets/WhatsAppRouterWidget'

function StatCard({ label, value, hint }: { label: string; value: string | number; hint?: string }) {
  return (
    <Card>
      <CardHeader>
        <CardDescription>{label}</CardDescription>
        <CardTitle className="text-2xl">{value}</CardTitle>
        {hint ? <div className="text-xs text-slate-500">{hint}</div> : null}
      </CardHeader>
    </Card>
  )
}

function computeStats(tasks: Task[]) {
  const pending = tasks.filter((t) => t.status === 'Draft' || t.status === 'Sent_To_User').length
  const overdue = tasks.filter((t) => t.status === 'Overdue').length
  const sentToday = tasks.filter((t) => t.status === 'Sent_To_User').length
  const aiProcessed = tasks.length
  return { pending, overdue, sentToday, aiProcessed }
}

export function DashboardPage() {
  const tasksQ = useQuery({ queryKey: ['tasks'], queryFn: api.getTasks })
  const logsQ = useQuery({ queryKey: ['logs'], queryFn: api.getLogs })

  const tasks = tasksQ.data ?? []
  const stats = computeStats(tasks)

  const statusData = [
    { name: 'Draft', value: tasks.filter((t) => t.status === 'Draft').length },
    { name: 'Sent', value: tasks.filter((t) => t.status === 'Sent_To_User').length },
    { name: 'Done', value: tasks.filter((t) => t.status === 'Done').length },
    { name: 'Blocked', value: tasks.filter((t) => t.status === 'Blocked').length },
    { name: 'Overdue', value: tasks.filter((t) => t.status === 'Overdue').length },
  ].filter((d) => d.value > 0)

  const agentData = ['Regulatory', 'Testing', 'Redelivery', 'Software', 'Electrical', 'Mechanical'].map((agent) => ({
    agent,
    tasks: tasks.filter((t) => t.handlingAgent === agent).length,
  }))

  return (
    <div className="space-y-4">
      <div className="grid gap-3 md:grid-cols-4">
        <StatCard label="Tasks Pending" value={stats.pending} hint="Draft + Sent to User" />
        <StatCard label="Overdue" value={stats.overdue} hint="Needs escalation" />
        <StatCard label="Sent Today" value={stats.sentToday} hint="Simulated" />
        <StatCard label="AI Processed" value={stats.aiProcessed} hint="Total parsed tasks" />
      </div>

      <div className="grid gap-3 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Task Status Distribution</CardTitle>
            <CardDescription>Live ledger state</CardDescription>
          </CardHeader>
          <CardContent className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={statusData} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85}>
                  {statusData.map((entry) => (
                    <Cell
                      key={entry.name}
                      fill={
                        entry.name === 'Overdue'
                          ? '#f97316'
                          : entry.name === 'Done'
                            ? '#22c55e'
                            : entry.name === 'Sent'
                              ? '#3b82f6'
                              : entry.name === 'Blocked'
                                ? '#a855f7'
                                : '#94a3b8'
                      }
                    />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: '#020617', border: '1px solid #1f2937' }} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Tasks by AI Slave</CardTitle>
            <CardDescription>Routing workload</CardDescription>
          </CardHeader>
          <CardContent className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={agentData}>
                <XAxis dataKey="agent" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} allowDecimals={false} />
                <Tooltip contentStyle={{ background: '#020617', border: '1px solid #1f2937' }} />
                <Bar dataKey="tasks" fill="#a855f7" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-3 lg:grid-cols-3">
        <WhatsAppRouterWidget />

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Activity Feed</CardTitle>
            <CardDescription>Latest 10 message logs</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-hidden rounded-lg border border-slate-800">
              <table className="w-full text-sm">
                <thead className="bg-slate-950/60 text-xs text-slate-400">
                  <tr>
                    <th className="px-3 py-2 text-left font-medium">Time</th>
                    <th className="px-3 py-2 text-left font-medium">Event</th>
                    <th className="px-3 py-2 text-left font-medium">Level</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {(logsQ.data ?? []).slice(0, 10).map((l) => (
                    <tr key={l.id} className="bg-slate-900/30">
                      <td className="px-3 py-2 text-xs text-slate-400">{new Date(l.createdAt).toLocaleString()}</td>
                      <td className="px-3 py-2 text-slate-200">{l.message}</td>
                      <td className="px-3 py-2">
                        <span
                          className={
                            l.level === 'success'
                              ? 'rounded-full bg-green-500/15 px-2 py-0.5 text-xs font-semibold text-green-400'
                              : l.level === 'warning'
                                ? 'rounded-full bg-orange-500/15 px-2 py-0.5 text-xs font-semibold text-orange-400'
                                : 'rounded-full bg-slate-500/15 px-2 py-0.5 text-xs font-semibold text-slate-300'
                          }
                        >
                          {l.level}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

