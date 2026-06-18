import React, { useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactFlowProvider } from "@xyflow/react";
import { LeftRail } from "./components/layout/LeftRail";
import { TopBar } from "./components/layout/TopBar";
import { RightPanel } from "./components/layout/RightPanel";
import { GraphCanvas } from "./components/canvas/GraphCanvas";
import { useAppGraphQuery } from "./hooks/useAppQuery";
import { useUIStore } from "./store/uiStore";
import { useGraphStore } from "./store/graphStore";
import { AlertCircle, RefreshCw } from "lucide-react";

// Initialize TanStack Query Client once
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false, // Standard practice to prevent distraction during review
    },
  },
});

// A wrapper component to consume state/hooks within context boundaries
const CoreDashboard: React.FC = () => {
  const { selectedAppId } = useUIStore();
  const setGraph = useGraphStore((s) => s.setGraph);

  // TanStack query to fetch the app graph topology
  const {
    data: graphData,
    isLoading,
    isError,
    error,
    refetch,
  } = useAppGraphQuery(selectedAppId);

  // Sync TanStack Cache into user-interactive Zustand store whenever app or cache changes
  useEffect(() => {
    if (graphData) {
      setGraph(graphData.nodes, graphData.edges);
    }
  }, [graphData, setGraph]);

  return (
    <div className="flex h-screen w-screen bg-[#090a0b] text-zinc-100 overflow-hidden select-none">
      {/* 1. Left Action & Icon Rail */}
      <LeftRail />

      {/* 2. Main Center-Right Panel Area */}
      <div className="flex-1 flex flex-col min-w-0 h-full relative">
        {/* Top Control Bar */}
        <TopBar />

        {/* Content Canvas / Screen viewports with loading/error fallbacks */}
        <main className="flex-1 flex min-w-0 relative h-[calc(100vh-4rem)]">
          {isError ? (
            /* Graph Error Screen */
            <div className="flex-1 flex flex-col items-center justify-center p-6 bg-[#040506] font-sans text-center">
              <div className="max-w-md bg-[#0d0e0f] border border-red-950/50 p-6 rounded-2xl shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-red-600/50" />
                
                <AlertCircle className="h-10 w-10 text-rose-500 mx-auto mb-4" />
                <h3 className="text-sm font-semibold tracking-wide text-zinc-100 uppercase font-mono">
                  Topology Fetch Interrupted
                </h3>
                <p className="text-xs text-zinc-400 mt-2.5 leading-relaxed">
                  The dashboard failed to securely retrieve the microservice connection schema. This could be due to a mock API latency test trigger.
                </p>
                
                <pre className="mt-4 p-3 bg-black rounded-lg text-[9px] text-rose-400 font-mono text-left max-h-24 overflow-y-auto whitespace-pre-wrap border border-zinc-900/80">
                  {error?.message || "HTTP 503 Service Unavailable"}
                </pre>

                <div className="mt-5 pt-1 flex items-center justify-center gap-2">
                  <button
                    onClick={() => refetch()}
                    className="flex items-center gap-2 px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white font-semibold rounded-lg text-xs font-mono transition-colors shadow-lg shadow-rose-600/10"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    <span>Retry Pipeline Fetch</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Main workspace with active ReactFlow Canvas */
            <div className="flex-1 h-full min-w-0 relative">
              <GraphCanvas />

              {/* TanStack Loading Spinner state overlay */}
              {isLoading && (
                <div className="absolute inset-0 bg-[#090a0b]/80 backdrop-blur-md flex flex-col items-center justify-center z-50">
                  <div className="space-y-4 text-center">
                    <div className="relative h-12 w-12 mx-auto">
                      {/* Dual-spinning premium loader loops */}
                      <div className="absolute inset-0 rounded-full border-2 border-zinc-800" />
                      <div className="absolute inset-0 rounded-full border-t-2 border-pink-500 animate-spin" />
                    </div>
                    <div>
                      <p className="text-xs font-mono text-zinc-300 font-semibold uppercase tracking-wider animate-pulse">
                        Resolving App Graph Cache...
                      </p>
                      <p className="text-[10px] text-zinc-500 font-mono mt-1">
                        In-memory API sequence simulating 1200ms latency
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Right sidebar details & switcher */}
          <RightPanel />
        </main>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ReactFlowProvider>
        <CoreDashboard />
      </ReactFlowProvider>
    </QueryClientProvider>
  );
}
