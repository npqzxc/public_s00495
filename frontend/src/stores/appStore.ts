import { create } from 'zustand';

interface AppState {
  sidebarOpen: boolean;
  toggleSidebar: () => void;
  selectedShiftType: string;
  setSelectedShiftType: (type: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  sidebarOpen: true,
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  selectedShiftType: 'all',
  setSelectedShiftType: (type) => set({ selectedShiftType: type }),
}));
