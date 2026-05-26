import { useQuery } from '@tanstack/react-query'
import { MessageSquareText, Phone, Users } from 'lucide-react'
import { api } from '../lib/api'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'

function SessionBadge({ active }: { active: boolean }) {
  return (
    <span
      className={
        active
          ? 'inline-flex items-center gap-2 rounded-full border border-green-500/40 bg-green-500/10 px-3 py-1 text-xs font-semibold text-green-400'
          : 'inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs font-medium text-slate-400'
      }
    >
      <span className={active ? 'h-2 w-2 rounded-full bg-green-400 animate-pulse' : 'h-2 w-2 rounded-full bg-slate-500'} />
      {active ? '💬 Active QA' : 'Idle (Listen Mode)'}
    </span>
  )
}

export function WhatsAppRouterWidget() {
  const usersQ = useQuery({ queryKey: ['users'], queryFn: api.getUsers })
  const team = usersQ.data ?? []

  return (
    <Card className="lg:col-span-1">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="h-4 w-4 text-blue-500" />
          Live WhatsApp Router Contexts
        </CardTitle>
        <CardDescription>Engineering team sessions</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {team.slice(0, 5).map((m, idx) => (
          <div key={m.id} className="rounded-lg border border-slate-800 bg-slate-950/40 p-3">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="truncate text-sm font-semibold text-slate-50">{m.name}</div>
                <div className="text-xs text-purple-400">{m.department}</div>
                <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                  <Phone className="h-3.5 w-3.5" />
                  {m.phoneNumber}
                </div>
              </div>
              <SessionBadge active={idx % 2 === 0} />
            </div>
          </div>
        ))}
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <MessageSquareText className="h-3.5 w-3.5 text-purple-400" />
          Router multiplexing {Math.ceil(team.length / 2)} active sessions
        </div>
      </CardContent>
    </Card>
  )
}

