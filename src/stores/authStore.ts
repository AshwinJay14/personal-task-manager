import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import type { Session } from '../types/auth'

interface AuthStore {
  /** null when nobody is logged in */
  session: Session | null
  startSession: (session: Session) => void
  endSession: () => void
}

// "persist" copies the session into sessionStorage, so refreshing the page does
// not log the user out. The browser clears it when the tab is closed, unlike
// localStorage. Any script on the page could still read it, so an XSS attack
// could steal the token. A real app would use an HttpOnly cookie instead.
export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      session: null,
      startSession: (session) => set({ session }),
      endSession: () => set({ session: null }),
    }),
    { name: 'task-manager-session', storage: createJSONStorage(() => sessionStorage) },
  ),
)
