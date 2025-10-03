import { create } from "zustand";

const useExpandedStore = create((set) => ({
  expandedRows: {},
  toggleRow: (id) =>
    set((state) => ({
      expandedRows: {
        ...state.expandedRows,
        [id]: !state.expandedRows[id],
      },
    })),
  setRow: (id, value) =>
    set((state) => ({
      expandedRows: {
        ...state.expandedRows,
        [id]: value,
      },
    })),
}));

export default useExpandedStore;
