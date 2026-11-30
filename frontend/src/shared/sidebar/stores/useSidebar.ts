import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"

interface SidebarState {
  open: boolean
}

interface SidebarStore extends SidebarState {
  setOpen: (open: boolean) => void
}

const useSidebarStore = create(
  persist<SidebarStore>(
    (set) => ({
      open: true,
      setOpen: (open: boolean) => set({ open })
    }),
    {
      name: "sidebar",
      storage: createJSONStorage(() => localStorage)
    }
  )
)

export default useSidebarStore
