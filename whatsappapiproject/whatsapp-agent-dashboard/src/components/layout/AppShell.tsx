import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { AppHeader } from './AppHeader'

export function AppShell() {
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-950 text-slate-50">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <AppHeader />
        <div className="min-h-0 flex-1 overflow-auto">
          <div className="mx-auto w-full max-w-[1600px] px-4 py-4">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  )
}

