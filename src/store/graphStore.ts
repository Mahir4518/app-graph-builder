import { create } from "zustand";
import {
  applyNodeChanges,
  applyEdgeChanges,
  NodeChange,
  EdgeChange,
} from "@xyflow/react";
import { CustomNode, CustomEdge, NodeKind, NodeStatus } from "../types";

interface GraphState {
  nodes: CustomNode[];
  edges: CustomEdge[];
  setGraph: (nodes: CustomNode[], edges: CustomEdge[]) => void;
  onNodesChange: (changes: NodeChange<CustomNode>[]) => void;
  onEdgesChange: (changes: EdgeChange[]) => void;
  updateNodeData: (id: string, updates: Partial<CustomNode["data"]>) => void;
  addNode: (kind: NodeKind) => void;
  deleteSelectedNode: (selectedId: string | null) => void;
}

export const useGraphStore = create<GraphState>((set, get) => ({
  nodes: [],
  edges: [],

  setGraph: (nodes, edges) => {
    set({ nodes, edges });
  },

  onNodesChange: (changes) => {
    set({
      nodes: applyNodeChanges(changes, get().nodes),
    });
  },

  onEdgesChange: (changes) => {
    set({
      edges: applyEdgeChanges(changes, get().edges),
    });
  },

  updateNodeData: (id, updates) => {
    set((state) => ({
      nodes: state.nodes.map((node) => {
        if (node.id === id) {
          return {
            ...node,
            data: {
              ...node.data,
              ...updates,
            },
          };
        }
        return node;
      }),
    }));
  },

  addNode: (kind) => {
    const id = `${kind}-${Date.now().toString().slice(-4)}`;
    const randomX = Math.floor(Math.random() * 200) + 150;
    const randomY = Math.floor(Math.random() * 200) + 150;
    
    // Create random or default values for our distinct new nodes
    const labelKind = kind === "service" ? "API Broker" : "Replica Set";
    const defaultData = {
      label: `${labelKind} #${id.split("-")[1]}`,
      kind,
      status: "Healthy" as NodeStatus,
      cpu: 35,
      memory: kind === "service" ? "1GB" : "4GB",
      disk: kind === "service" ? "20GB" : "120GB",
      region: "us-west-1",
      costPerHour: kind === "service" ? 0.04 : 0.12,
      description: `Auto-generated ${kind} resource instance. Connected on the canvas grid.`,
    };

    const newNode: CustomNode = {
      id,
      type: "customNode", // We will register our singular custom design node type
      position: { x: randomX, y: randomY },
      data: defaultData,
    };

    // Auto-create a helpful edge connecting our new node if there is an existing node
    const currentNodes = get().nodes;
    let newEdges = get().edges;
    if (currentNodes.length > 0) {
      const sourceId = currentNodes[currentNodes.length - 1].id;
      const newEdge: CustomEdge = {
        id: `e-${sourceId}-${id}`,
        source: sourceId,
        target: id,
        animated: true,
      };
      newEdges = [...newEdges, newEdge];
    }

    set((state) => ({
      nodes: [...state.nodes, newNode],
      edges: newEdges,
    }));
  },

  deleteSelectedNode: (selectedId) => {
    if (!selectedId) return;
    set((state) => ({
      nodes: state.nodes.filter((n) => n.id !== selectedId),
      // Clean up connected edges too
      edges: state.edges.filter((e) => e.source !== selectedId && e.target !== selectedId),
    }));
  },
}));
