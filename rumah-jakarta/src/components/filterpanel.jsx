import { create } from 'zustand'

// ⚠️  Sengaja tidak import DEFAULT_FILTERS dari useProperties
// untuk menghindari circular dependency saat module pertama kali diload.
// Nilai ini identik dengan DEFAULT_FILTERS di useProperties.js
const INITIAL_FILTERS = {
  harga_min:   0,
  harga_max:   20_000_000_000,
  wilayah:     '',
  tipe:        '',
  kamar_tidur: 0,
  kamar_mandi: 0,
  sertifikat:  '',
  fasilitas:   [],
  keyword:     '',
}

export const useFilterStore = create((set) => ({
  filters:     { ...INITIAL_FILTERS },
  sortKey:     'created_at:desc',
  viewMode:    'grid',    // 'grid' | 'list'
  compareList: [],        // max 3 property IDs

  setFilter: (key, value) =>
    set((s) => ({ filters: { ...s.filters, [key]: value } })),

  resetFilters: () =>
    set({ filters: { ...INITIAL_FILTERS } }),

  setSortKey:  (k) => set({ sortKey: k }),
  setViewMode: (m) => set({ viewMode: m }),

  toggleCompare: (id) =>
    set((s) => {
      const list = s.compareList
      if (list.includes(id))  return { compareList: list.filter((x) => x !== id) }
      if (list.length >= 3)   return s
      return { compareList: [...list, id] }
    }),

  clearCompare: () => set({ compareList: [] }),
}))