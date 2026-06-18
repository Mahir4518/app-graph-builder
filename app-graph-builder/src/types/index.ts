import type { Edge, Node } from '@xyflow/react';

export type NodeStatus = 'healthy' | 'degraded' | 'down';
export type NodeKind = 'service' | 'database';

export interface AppSummary {
  id: string;
  name: string;
  icon: string;
}

export interface ServiceNodeData extends Record<string, unknown> {
  label: string;
  description?: string;
  status: NodeStatus;
  /** 0-100 value driven by the synced slider + numeric input in the inspector */
  value: number;
  kind: NodeKind;
}

export type AppNode = Node<ServiceNodeData, 'app'>;

export interface AppGraph {
  nodes: AppNode[];
  edges: Edge[];
}
