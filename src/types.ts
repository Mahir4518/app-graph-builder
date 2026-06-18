import { Node as RFNode, Edge as RFEdge } from "@xyflow/react";

export type NodeKind = "service" | "database";
export type NodeStatus = "Healthy" | "Degraded" | "Down";

export interface NodeData extends Record<string, unknown> {
  label: string;
  kind: NodeKind;
  status: NodeStatus;
  cpu: number; // 0 - 100
  memory: string; // e.g., "512MB"
  disk: string; // e.g., "10GB"
  region: string; // e.g., "us-east-1"
  costPerHour: number; // e.g. 0.03
  description: string;
}

export type CustomNode = RFNode<NodeData>;
export type CustomEdge = RFEdge;

export interface AppInfo {
  id: string;
  name: string;
  icon: string; // Lucide icon name or emoji
  description: string;
  status: string;
}

export interface AppGraph {
  nodes: CustomNode[];
  edges: CustomEdge[];
}
