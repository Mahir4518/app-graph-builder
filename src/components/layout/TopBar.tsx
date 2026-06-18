import React from "react";
import { useReactFlow } from "@xyflow/react";
import {
  Maximize2,
  Plus,
  Share2,
  AlertTriangle,
  Play,
  RotateCcw,
  CheckCircle,
  Database,
  Cpu,
} from "lucide-react";
import { useUIStore } from "../../store/uiStore";
import { useGraphStore } from "../../store/graphStore";

export const TopBar: React.FC = () => {
  const { fitView } = useReactFlow();
  const { shouldFail, setShouldFail, selectedAppId } = useUIStore();
  const { addNode } = useGraphStore();

  // Handle addition of nodes
  const handleAddServiceNode = () => {
    addNode("service");
  };

  const handleAddDatabaseNode = () => {
    addNode("database");
  };

  const handleFitView = () => {
    fitView({ duration: 400 });
  };

  // Human friendly apps label matches
  const appNamesMap: Record<string, string> = {
    "billing-platform": "Billing Platform v1.4",
    "ai-recommender": "AI Recommendation Hub v2.1-beta",
    "analytics-pipeline": "Analytics Pipeline Worker",
  };

  const currentAppNameDesc = appNamesMap[selectedAppId] || "App Workspace";

  return (
    <header className="h-16 border-b border-[#1a1b1d] bg-[#0c0d0e] px-6 flex items-center justify-between z-20 select-none">
      {/* App details / switcher label */}
      <div className="flex items-center gap-3">
        <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
        <h1 className="text-zinc-200 font-medium font-sans tracking-tight text-sm md:text-base">
          {currentAppNameDesc}
        </h1>
        <span className="text-[10px] bg-[#1a1b1d] text-zinc-400 px-2 py-0.5 rounded font-mono border border-zinc-800">
          STABLE
        </span>
      </div>

      {/* Action triggers group */}
      <div className="flex items-center gap-2 md:gap-4">
        {/* Toggle Simulated API Failures */}
        <button
          onClick={() => setShouldFail(!shouldFail)}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-mono transition-all font-medium ${
            shouldFail
              ? "bg-[#2c1a1e] text-red-400 border-red-900/50 hover:bg-[#3d2026]"
              : "bg-[#0e1614] text-emerald-400 border-emerald-950/50 hover:bg-[#12211d]"
          }`}
          title="Toggle to test API error fallback states on TanStack queries"
        >
          {shouldFail ? (
            <>
              <AlertTriangle className="h-3.5 w-3.5 animate-bounce" />
              <span>Simulate API Error: ON</span>
            </>
          ) : (
            <>
              <CheckCircle className="h-3.5 w-3.5" />
              <span>Simulate API Error: OFF</span>
            </>
          )}
        </button>

        {/* Add Nodes panel (Bonus actions) */}
        <div className="flex items-center gap-1 bg-[#121315] p-1 rounded-lg border border-zinc-800/80">
          <button
            onClick={handleAddServiceNode}
            className="flex items-center gap-1 px-2.5 py-1 text-zinc-300 hover:text-white rounded hover:bg-[#1f2022] text-xs font-sans transition-colors"
            title="Add a new Compute/API service node"
          >
            <Plus className="h-3 w-3 text-pink-500" />
            <Cpu className="h-3 w-3 text-zinc-500" />
            <span className="hidden sm:inline">Add Service</span>
          </button>
          <div className="h-3 w-[1px] bg-zinc-800" />
          <button
            onClick={handleAddDatabaseNode}
            className="flex items-center gap-1 px-2.5 py-1 text-zinc-300 hover:text-white rounded hover:bg-[#1f2022] text-xs font-sans transition-colors"
            title="Add a new persistent Database node"
          >
            <Plus className="h-3 w-3 text-amber-500" />
            <Database className="h-3 w-3 text-zinc-500" />
            <span className="hidden sm:inline">Add Database</span>
          </button>
        </div>

        {/* Fit View Core Controller */}
        <button
          onClick={handleFitView}
          className="p-2 text-zinc-400 hover:text-zinc-100 bg-[#121315] hover:bg-[#1c1d1f] border border-zinc-800 rounded-lg transition-colors flex items-center gap-1.5 text-xs font-mono"
          title="Auto fit layout boundary manually (Shortcut: F)"
        >
          <Maximize2 className="h-3.5 w-3.5 text-zinc-400" />
          <span className="hidden md:inline">Fit View</span>
        </button>

        {/* Generic mock decorations */}
        <div className="hidden sm:flex items-center gap-1.5 border-l border-zinc-800 pl-3">
          <button className="p-2 text-zinc-500 hover:text-zinc-300 transition-colors" title="Export / Share topology schema">
            <Share2 className="h-4 w-4" />
          </button>
          <button className="p-2 text-zinc-500 hover:text-zinc-300 transition-colors" title="Revert edits">
            <RotateCcw className="h-4 w-4" />
          </button>
          
          <div className="h-8 w-8 bg-zinc-800 rounded-full flex items-center justify-center font-bold text-xs text-white border border-zinc-700 select-none cursor-pointer" title="Developer user session">
            D
          </div>
        </div>
      </div>
    </header>
  );
};
