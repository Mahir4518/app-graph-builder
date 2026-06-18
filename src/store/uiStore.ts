import { create } from "zustand";

interface UIState {
  selectedAppId: string;
  selectedNodeId: string | null;
  isMobilePanelOpen: boolean;
  activeInspectorTab: "Config" | "Runtime";
  shouldFail: boolean; // Flag to demonstrate TanStack Query error handling state on demand
  setSelectedAppId: (appId: string) => void;
  setSelectedNodeId: (nodeId: string | null) => void;
  setIsMobilePanelOpen: (isOpen: boolean) => void;
  setActiveInspectorTab: (tab: "Config" | "Runtime") => void;
  setShouldFail: (fail: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
  selectedAppId: "billing-platform", // Initial default app
  selectedNodeId: null,
  isMobilePanelOpen: false,
  activeInspectorTab: "Config",
  shouldFail: false,
  setSelectedAppId: (appId) => set(() => ({
    selectedAppId: appId,
    selectedNodeId: null, // Clear node selection on app change
  })),
  setSelectedNodeId: (nodeId) => set(() => ({
    selectedNodeId: nodeId,
  })),
  setIsMobilePanelOpen: (isOpen) => set({ isMobilePanelOpen: isOpen }),
  setActiveInspectorTab: (tab) => set({ activeInspectorTab: tab }),
  setShouldFail: (fail) => set({ shouldFail: fail }),
}));
