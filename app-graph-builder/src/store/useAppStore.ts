import { create } from 'zustand';

export type InspectorTab = 'config' | 'runtime';

interface AppUiState {
  /** Required Zustand state per the task spec */
  selectedAppId: string | null;
  selectedNodeId: string | null;
  isMobilePanelOpen: boolean;
  activeInspectorTab: InspectorTab;

  /** Extra UI-only flag used to demo the TanStack Query error state */
  simulateError: boolean;

  setSelectedAppId: (id: string | null) => void;
  setSelectedNodeId: (id: string | null) => void;
  setMobilePanelOpen: (open: boolean) => void;
  toggleMobilePanel: () => void;
  setActiveInspectorTab: (tab: InspectorTab) => void;
  setSimulateError: (value: boolean) => void;
}

export const useAppStore = create<AppUiState>((set) => ({
  selectedAppId: null,
  selectedNodeId: null,
  isMobilePanelOpen: false,
  activeInspectorTab: 'config',
  simulateError: false,

  // Switching apps invalidates whatever node was selected on the old graph.
  setSelectedAppId: (id) => set({ selectedAppId: id, selectedNodeId: null }),
  setSelectedNodeId: (id) => set({ selectedNodeId: id }),
  setMobilePanelOpen: (open) => set({ isMobilePanelOpen: open }),
  toggleMobilePanel: () => set((state) => ({ isMobilePanelOpen: !state.isMobilePanelOpen })),
  setActiveInspectorTab: (tab) => set({ activeInspectorTab: tab }),
  setSimulateError: (value) => set({ simulateError: value }),
}));
