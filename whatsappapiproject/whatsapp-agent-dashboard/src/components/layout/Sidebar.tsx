import { NavLink } from 'react-router-dom'
import {
  BookOpen,
  LayoutDashboard,
  ListTodo,
  Sparkles,
  Users,
} from 'lucide-react'
import { cn } from '../../lib/utils'
import { useUIStore } from '../../store/ui'
import { Button } from '../ui/button'

const nav = [
  { to: '/', label: 'Command Center', icon: LayoutDashboard },
  { to: '/workbench', label: 'AI Workbench', icon: Sparkles },
  { to: '/tasks', label: 'Task Engine', icon: ListTodo },
  { to: '/team', label: 'Team Directory', icon: Users },
  { to: '/knowledge', label: 'Knowledge Vault', icon: BookOpen },
]

export function Sidebar() {
  const collapsed = useUIStore((s) => s.sidebarCollapsed)
  const toggle = useUIStore((s) => s.toggleSidebar)

  return (
    <aside
      className={cn(
        'flex h-full flex-col border-r border-slate-800 bg-slate-950/60 backdrop-blur',
        collapsed ? 'w-[72px]' : 'w-[280px]',
      )}
    >
      <div className="flex items-center justify-between gap-2 px-3 py-3">
        <div className={cn('min-w-0', collapsed && 'sr-only')}>
          <p className="text-xs font-semibold uppercase tracking-widest text-purple-400">
            Agentic WhatsApp
          </p>
          <p className="truncate text-sm font-semibold text-slate-50">
            Workflow Cockpit
          </p>
        </div>
        <Button variant="outline" size="icon" onClick={toggle} aria-label="Toggle sidebar">
          <span className="text-xs font-bold">{collapsed ? '»' : '«'}</span>
        </Button>
      </div>

      <nav className="flex-1 space-y-1 px-2 py-2">
        {nav.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-slate-900 hover:text-slate-50',
                  isActive && 'bg-slate-900 text-slate-50 ring-1 ring-slate-800',
                )
              }
              end={item.to === '/'}
            >
              <Icon className="h-4 w-4 shrink-0 text-blue-500" />
              <span className={cn('truncate', collapsed && 'sr-only')}>{item.label}</span>
            </NavLink>
          )
        })}
      </nav>

      <div className="p-3">
        <div className="rounded-lg border border-slate-800 bg-slate-900/40 px-3 py-2">
          <p className={cn('text-xs font-medium text-slate-400', collapsed && 'sr-only')}>
            Twin Doorway
          </p>
          <p className={cn('text-xs text-slate-500', collapsed && 'sr-only')}>
            Workbench + WhatsApp live
          </p>
        </div>
      </div>
    </aside>
  )
}

