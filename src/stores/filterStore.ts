import { create } from 'zustand'
import { defaultFilters, type TaskFilters } from '../utils/filterTasks'

interface FilterStore {
  filters: TaskFilters
  setFilters: (filters: TaskFilters) => void
  clearFilters: () => void
}

// Global so the filters are still there when the user opens a task and comes
// back to the list.
export const useFilterStore = create<FilterStore>()((set) => ({
  filters: defaultFilters,
  setFilters: (filters) => set({ filters }),
  clearFilters: () => set({ filters: defaultFilters }),
}))
