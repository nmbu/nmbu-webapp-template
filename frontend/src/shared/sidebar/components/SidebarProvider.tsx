import { useShallow } from "zustand/shallow"

import { SidebarProvider as AppSidebarProvider } from "#/components/ui/sidebar"

import useSidebarStore from "../stores/useSidebar"

interface SidebarProviderProps {
  children: React.ReactNode
}

export default function SidebarProvider({ children }: SidebarProviderProps) {
  const { open, setOpen } = useSidebarStore(
    useShallow((s) => ({ open: s.open, setOpen: s.setOpen })),
  )

  return (
    <AppSidebarProvider open={open} onOpenChange={setOpen}>
      {children}
    </AppSidebarProvider>
  )
}
