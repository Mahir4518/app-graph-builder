import type { Edge } from '@xyflow/react';
import { create } from 'zustand';
import type { AppNode, ServiceNodeData } from '@/types';

/**
 * Holds the *editable* graph that ReactFlow renders.
 *
 * Why a separate store from useAppStore?
 * useAppStore is UI-only state (the task spec is explicit about that).
 * The graph itself is fetched server-side data that becomes locally
 * mutable once loaded (dragging, editing, deleting). Keeping it in its
 * own store means FlowCanvas and NodeInspector both read/write the same
 * source of truth without prop drilling, and ReactFlow's onNodesChange/
 * onEdgesChange stay the only place positions/selection are mutated.
 */
interface GraphState {
  nodes: AppNode[];
  edges: Edge[];
  setGraph: (nodes: AppNode[], edges: Edge[]) => void;
  setNodes: (nodes: AppNode[]) => void;
  setEdges: (edges: Edge[]) => void;
  updateNodeData: (id: string, partial: Partial<ServiceNodeData>) => void;
  addServiceNode: () => void;
}

export const useGraphStore = create<GraphState>((set) => ({
  nodes: [],
  edges: [],

  setGraph: (nodes, edges) => set({ nodes, edges }),
  setNodes: (nodes) => set({ nodes }),
  setEdges: (edges) => set({ edges }),

  updateNodeData: (id, partial) =>
    set((state) => ({
      nodes: state.nodes.map((node) =>
        node.id === id ? { ...node, data: { ...node.data, ...partial } } : node,
      ),
    })),

  addServiceNode: () =>
    set((state) => {
      const id = `node-${Date.now()}`;
      const newNode: AppNode = {
        id,
        type: 'app',
        position: { x: 140 + (state.nodes.length % 4) * 40, y: 340 },
        data: {
          label: 'New Service',
          description: '',
          status: 'healthy',
          value: 50,
          kind: 'service',
        },
      };
      return { nodes: [...state.nodes, newNode] };
    }),
}));
