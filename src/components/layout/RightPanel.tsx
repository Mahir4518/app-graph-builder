import React from "react";
import { useUIStore } from "../../store/uiStore";
import { AppsList } from "../inspector/AppsList";
import { NodeInspector } from "../inspector/NodeInspector";
import { ChevronLeft, Menu, X, Settings2 } from "lucide-react";

export const RightPanel: React.FC = () => {
  const {
    selectedNodeId,
    setSelectedNodeId,
    isMobilePanelOpen,
    setIsMobilePanelOpen,
  } = useUIStore();

  const handleBackToApps = () => {
    setSelectedNodeId(null);
  };

  const renderPanelContents = () => {
    if (selectedNodeId) {
      return (
        <div className="space-y-4 animate-fade-in text-zinc-300" id="panel-inspector-content">
          <button
            onClick={handleBackToApps}
            className="group flex items-center gap-1.5 text-zinc-400 hover:text-white text-xs font-mono transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
            <span>Back to Console</span>
          </button>
          <NodeInspector />
        </div>
      );
    }

    return (
      <div className="space-y-4" id="panel-apps-content-wrapper">
        <AppsList />
      </div>
    );
  };

  const panelTitle = selectedNodeId ? "Node Client Inspector" : "Control Console";

  return (
    <>
      {/* 1. Mobile Menu Action Float (hidden on large displays width >= 1024px) */}
      {!isMobilePanelOpen && (
        <button
          onClick={() => setIsMobilePanelOpen(true)}
          className="fixed bottom-6 right-6 lg:hidden h-12 w-12 bg-pink-600 hover:bg-pink-500 text-white rounded-full flex items-center justify-center shadow-lg shadow-pink-500/30 transition-all z-30 ring-2 ring-pink-400/25 cursor-pointer"
          title="Open Registry & Inspector"
        >
          <Menu className="h-6 w-6" />
        </button>
      )}

      {/* 2. Standard Permanent Sidebar on Large Desktop Displays (width >= 1024px) */}
      <aside className="hidden lg:flex flex-col w-96 bg-[#0c0d0e] border-l border-[#1a1b1d] h-full overflow-y-auto shrink-0 z-15 select-none p-6">
        <div className="flex items-center gap-2 mb-6 border-b border-zinc-900 pb-3">
          <Settings2 className="h-4.5 w-4.5 text-pink-500" />
          <h2 className="text-sm font-semibold tracking-wide text-zinc-100 uppercase font-mono">
            {panelTitle}
          </h2>
        </div>
        <div className="flex-1 space-y-4">{renderPanelContents()}</div>
      </aside>

      {/* 3. Sliding Panel Drawer Overlay for Mobile Viewports (width < 1024px) */}
      {isMobilePanelOpen && (
        <div className="fixed inset-0 lg:hidden flex justify-end z-40 animate-fade-in">
          {/* Backdrop screen barrier */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm pointer-events-auto"
            onClick={() => setIsMobilePanelOpen(false)}
          />

          {/* Sliding container, animating right-to-left */}
          <div className="relative w-80 max-w-md h-full bg-[#0c0d0e] border-l border-[#1a1b1d] shadow-2xl flex flex-col p-6 overflow-y-auto transform transition-transform duration-300 ease-out z-50">
            {/* Header close header */}
            <div className="flex items-center justify-between mb-6 pb-3 border-b border-zinc-900">
              <div className="flex items-center gap-2">
                <Settings2 className="h-4 w-4 text-pink-500" />
                <span className="text-xs font-semibold tracking-wider uppercase font-mono text-zinc-100">
                  {panelTitle}
                </span>
              </div>
              <button
                onClick={() => setIsMobilePanelOpen(false)}
                className="p-1 rounded-md text-zinc-500 hover:text-zinc-200 cursor-pointer"
                title="Close drawer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Content list block */}
            <div className="flex-1">{renderPanelContents()}</div>
          </div>
        </div>
      )}
    </>
  );
};
