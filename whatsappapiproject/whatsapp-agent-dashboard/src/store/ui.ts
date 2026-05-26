import { create } from 'zustand'

type UIState = {
  sidebarCollapsed: boolean
  activeUserName: string
  setSidebarCollapsed: (collapsed: boolean) => void
  toggleSidebar: () => void
  setActiveUserName: (name: string) => void
}

export const useUIStore = create<UIState>((set) => ({
  sidebarCollapsed: false,
  activeUserName: 'Admin',
  setSidebarCollapsed: (sidebarCollapsed) => set({ sidebarCollapsed }),
  toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
  setActiveUserName: (activeUserName) => set({ activeUserName }),
}))

