import { ChevronDown } from 'lucide-react'
import * as DropdownMenu from '@radix-ui/react-dropdown-menu'
import { useUIStore } from '../../store/ui'
import { cn } from '../../lib/utils'
import { Button } from '../ui/button'

export function AppHeader() {
  const name = useUIStore((s) => s.activeUserName)
  const collapsed = useUIStore((s) => s.sidebarCollapsed)

  return (
    <header className="flex items-center justify-between border-b border-slate-800 bg-slate-950/40 px-4 py-3">
      <div className="min-w-0">
        <h1 className="truncate text-sm font-semibold text-slate-50">
          Agentic WhatsApp Workflow Automation System
        </h1>
        <p className="truncate text-xs text-slate-400">
          Command &amp; Control Cockpit {collapsed ? '• Compact nav' : '• Expanded nav'}
        </p>
      </div>

      <DropdownMenu.Root>
        <DropdownMenu.Trigger asChild>
          <Button variant="secondary" className={cn('gap-2')}>
            <span className="text-xs font-semibold">{name}</span>
            <ChevronDown className="h-4 w-4" />
          </Button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Portal>
          <DropdownMenu.Content
            align="end"
            className="z-50 min-w-[220px] rounded-lg border border-slate-800 bg-slate-950 p-1 text-sm shadow-xl shadow-black/40"
          >
            <DropdownMenu.Item className="cursor-default rounded-md px-3 py-2 text-xs text-slate-400">
              Signed in as <span className="font-semibold text-slate-200">{name}</span>
            </DropdownMenu.Item>
            <DropdownMenu.Separator className="my-1 h-px bg-slate-800" />
            <DropdownMenu.Item className="rounded-md px-3 py-2 text-sm text-slate-200 outline-none hover:bg-slate-900">
              Profile (mock)
            </DropdownMenu.Item>
            <DropdownMenu.Item className="rounded-md px-3 py-2 text-sm text-slate-200 outline-none hover:bg-slate-900">
              Settings (mock)
            </DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu.Portal>
      </DropdownMenu.Root>
    </header>
  )
}

