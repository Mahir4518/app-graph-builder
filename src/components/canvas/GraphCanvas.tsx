import React, { useEffect, useMemo } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  BackgroundVariant,
  useReactFlow,
  OnConnect,
  addEdge,
  Connection,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";

import { useGraphStore } from "../../store/graphStore";
import { useUIStore } from "../../store/uiStore";
import { CustomNodeWidget } from "./CustomNodeWidget";
import { CustomEdge } from "../../types";

export const GraphCanvas: React.FC = () => {
  const {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    setGraph,
    deleteSelectedNode,
  } = useGraphStore();

  const {
    selectedNodeId,
    setSelectedNodeId,
    setIsMobilePanelOpen,
  } = useUIStore();

  const { fitView } = useReactFlow();

  // Register custom node designs
  const nodeTypes = useMemo(
    () => ({
      customNode: CustomNodeWidget,
    }),
    []
  );

  // Keyboard shortcut listener to fit view boundary (Bonus requirement)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === "INPUT" ||
        document.activeElement?.tagName === "TEXTAREA"
      ) {
        return;
      }
      if (e.key === "f" || e.key === "F") {
        e.preventDefault();
        fitView({ duration: 400 });
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [fitView]);

  // Sync selectedNodeId state with click events
  const onNodeClick = (_event: React.MouseEvent, node: any) => {
    setSelectedNodeId(node.id);
    setIsMobilePanelOpen(true);
  };

  const onPaneClick = () => {
    setSelectedNodeId(null);
  };

  // Connect handler helper
  const onConnect: OnConnect = (connection: Connection) => {
    const newEdge: CustomEdge = {
      id: `e-${connection.source}-${connection.target}`,
      source: connection.source || "",
      target: connection.target || "",
      animated: true,
    };
    
    // Supplement existing edges in store
    const updatedEdges = addEdge(newEdge, edges);
    setGraph(nodes, updatedEdges);
  };

  return (
    <div className="flex-1 h-full w-full relative bg-[#090a0b] overflow-hidden" id="canvas-container">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        onConnect={onConnect}
        deleteKeyCode={["Backspace", "Delete"]}
        fitView
        className="font-sans"
        id="app-graph-canvas"
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={16}
          size={1.2}
          color="#222325"
        />
        <Controls
          className="!bg-[#111213] !border !border-zinc-800 !text-zinc-300 font-mono shadow-xl rounded-lg [&_button]:!border-zinc-800"
          showInteractive={false}
        />

        {/* Floating Hotkeys Helper Badge on Left Corner */}
        <div className="absolute bottom-4 left-4 pointer-events-none select-none z-10 bg-[#0e0f10]/80 border border-zinc-800/80 px-2.5 py-1.5 rounded-md font-mono text-[10px] text-zinc-500 hidden sm:block backdrop-blur-sm">
          <span className="text-zinc-300 bg-zinc-800 px-1 py-0.5 rounded mr-1">F</span> Focus / Fit View
        </div>
      </ReactFlow>
    </div>
  );
};
