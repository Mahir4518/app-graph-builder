import { useQuery } from "@tanstack/react-query";
import { AppInfo, AppGraph } from "../types";
import { useUIStore } from "../store/uiStore";

// Mock Apps list
const MOCK_APPS: AppInfo[] = [
  {
    id: "billing-platform",
    name: "Billing Platform",
    icon: "CreditCard",
    description: "Core subscription billing and invoicing ledger architecture.",
    status: "Healthy",
  },
  {
    id: "ai-recommender",
    name: "AI Recommendation Hub",
    icon: "Bot",
    description: "Personalized recommendation worker services and LLM backend caches.",
    status: "Degraded",
  },
  {
    id: "analytics-pipeline",
    name: "Analytics Pipeline",
    icon: "BarChart3",
    description: "High-throughput telemetry ingestion queue and aggregations.",
    status: "Healthy",
  },
];

// Helper to delay for latency simulation
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Mock app Graphs data
const MOCK_GRAPHS: Record<string, AppGraph> = {
  "billing-platform": {
    nodes: [
      {
        id: "gateway-1",
        type: "customNode",
        position: { x: 100, y: 150 },
        data: {
          label: "API Gateway",
          kind: "service",
          status: "Healthy",
          cpu: 18,
          memory: "1GB",
          disk: "10GB",
          region: "us-east-1",
          costPerHour: 0.02,
          description: "Ingress proxy router handling TLS termination and tenant rate-limiting.",
        },
      },
      {
        id: "worker-1",
        type: "customNode",
        position: { x: 400, y: 100 },
        data: {
          label: "Invoicing Engine",
          kind: "service",
          status: "Healthy",
          cpu: 45,
          memory: "2GB",
          disk: "30GB",
          region: "us-east-1",
          costPerHour: 0.15,
          description: "Batch invoices cron generator and stripe event listener worker.",
        },
      },
      {
        id: "db-1",
        type: "customNode",
        position: { x: 400, y: 300 },
        data: {
          label: "Ledger Store (PG)",
          kind: "database",
          status: "Healthy",
          cpu: 12,
          memory: "8GB",
          disk: "250GB",
          region: "us-east-1",
          costPerHour: 0.45,
          description: "Primary relational store holding audit ledgers and double-entry accounts.",
        },
      },
    ],
    edges: [
      { id: "e-gateway-worker", source: "gateway-1", target: "worker-1", animated: true },
      { id: "e-gateway-db", source: "gateway-1", target: "db-1", animated: false },
    ],
  },

  "ai-recommender": {
    nodes: [
      {
        id: "portal-1",
        type: "customNode",
        position: { x: 120, y: 180 },
        data: {
          label: "Web Portal API",
          kind: "service",
          status: "Healthy",
          cpu: 28,
          memory: "2GB",
          disk: "20GB",
          region: "eu-central-1",
          costPerHour: 0.08,
          description: "Main customer-facing REST endpoint servicing suggestions query requests.",
        },
      },
      {
        id: "model-server",
        type: "customNode",
        position: { x: 380, y: 80 },
        data: {
          label: "Embedding Engine",
          kind: "service",
          status: "Degraded",
          cpu: 94,
          memory: "16GB",
          disk: "100GB",
          region: "eu-central-1",
          costPerHour: 0.85,
          description: "High CPU vector embedding model processing raw product profiles.",
        },
      },
      {
        id: "vector-db",
        type: "customNode",
        position: { x: 430, y: 280 },
        data: {
          label: "Pinecone Cluster",
          kind: "database",
          status: "Healthy",
          cpu: 31,
          memory: "32GB",
          disk: "500GB",
          region: "eu-central-1",
          costPerHour: 1.20,
          description: "Distributed indices keeping fast approximate-nearest-neighbor models.",
        },
      },
    ],
    edges: [
      { id: "e-portal-model", source: "portal-1", target: "model-server", animated: true },
      { id: "e-model-vector", source: "model-server", target: "vector-db", animated: true },
    ],
  },

  "analytics-pipeline": {
    nodes: [
      {
        id: "collector-1",
        type: "customNode",
        position: { x: 100, y: 200 },
        data: {
          label: "Log Collector",
          kind: "service",
          status: "Healthy",
          cpu: 10,
          memory: "512MB",
          disk: "15GB",
          region: "ap-southeast-1",
          costPerHour: 0.03,
          description: "Ultra-fast websocket pipeline receiver for beacon analytics payloads.",
        },
      },
      {
        id: "fast-cache",
        type: "customNode",
        position: { x: 350, y: 100 },
        data: {
          label: "Ingestion Queue (Redis)",
          kind: "database",
          status: "Healthy",
          cpu: 48,
          memory: "16GB",
          disk: "40GB",
          region: "ap-southeast-1",
          costPerHour: 0.30,
          description: "In-memory circular buffer feeding analytics events downstream.",
        },
      },
      {
        id: "cruncher-1",
        type: "customNode",
        position: { x: 360, y: 320 },
        data: {
          label: "Aggregator Service",
          kind: "service",
          status: "Down",
          cpu: 0,
          memory: "4GB",
          disk: "30GB",
          region: "ap-southeast-1",
          costPerHour: 0.18,
          description: "Continuous roll-up system writing periodic aggregations to DB caches.",
        },
      },
    ],
    edges: [
      { id: "e-collector-cache", source: "collector-1", target: "fast-cache", animated: true },
      { id: "e-cache-cruncher", source: "fast-cache", target: "cruncher-1", animated: false },
    ],
  },
};

// GET /apps
export const useAppsQuery = () => {
  const shouldFail = useUIStore((s) => s.shouldFail);

  return useQuery<AppInfo[], Error>({
    queryKey: ["apps"],
    queryFn: async () => {
      await sleep(1000); // simulate 1 second API latency
      if (shouldFail) {
        throw new Error("HTTP 500: Failed to load application registries from dashboard services.");
      }
      return MOCK_APPS;
    },
    retry: false, // Turn off auto retry so error state triggers instantly for demonstration
  });
};

// GET /apps/:appId/graph
export const useAppGraphQuery = (appId: string) => {
  const shouldFail = useUIStore((s) => s.shouldFail);

  return useQuery<AppGraph, Error>({
    queryKey: ["app-graph", appId],
    queryFn: async () => {
      await sleep(1200); // simulate 1.2s graph generation latency
      if (shouldFail) {
        throw new Error(`HTTP 503: Storage engine lookup failed for app: '${appId}'. DB_RESOURCE_UNAVAILABLE`);
      }
      const graph = MOCK_GRAPHS[appId];
      if (!graph) {
        throw new Error(`Platform app '${appId}' does not have any active graph layout.`);
      }
      // Return a deep clone to let Zustand manage mutability beautifully
      return JSON.parse(JSON.stringify(graph)) as AppGraph;
    },
    enabled: !!appId,
    retry: false,
  });
};
