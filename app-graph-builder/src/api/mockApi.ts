import type { AppGraph, AppNode, AppSummary } from '@/types';
import type { Edge } from '@xyflow/react';

/**
 * In-memory mock "backend". No real network calls are made — every
 * function just waits a bit (to simulate latency) and resolves/rejects.
 */

const APPS: AppSummary[] = [
  { id: 'supertokens-golang', name: 'supertokens-golang', icon: '🟪' },
  { id: 'supertokens-java', name: 'supertokens-java', icon: '🟧' },
  { id: 'supertokens-python', name: 'supertokens-python', icon: '🚀' },
  { id: 'supertokens-ruby', name: 'supertokens-ruby', icon: '🔻' },
];

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function fetchApps(shouldFail: boolean): Promise<AppSummary[]> {
  await wait(450 + Math.random() * 350);
  if (shouldFail) {
    throw new Error('Could not load apps. The apps service is unreachable.');
  }
  return APPS;
}

function buildGraph(appId: string): AppGraph {
  const nodes: AppNode[] = [
    {
      id: `${appId}::api`,
      type: 'app',
      position: { x: 60, y: 140 },
      data: {
        label: 'API Gateway',
        description: 'Routes incoming auth requests to the right service.',
        status: 'healthy',
        value: 70,
        kind: 'service',
      },
    },
    {
      id: `${appId}::postgres`,
      type: 'app',
      position: { x: 380, y: 40 },
      data: {
        label: 'Postgres',
        description: 'Primary store for users and sessions.',
        status: 'healthy',
        value: 45,
        kind: 'database',
      },
    },
    {
      id: `${appId}::redis`,
      type: 'app',
      position: { x: 380, y: 240 },
      data: {
        label: 'Redis',
        description: 'Session + rate-limit cache.',
        status: 'degraded',
        value: 30,
        kind: 'database',
      },
    },
  ];

  const edges: Edge[] = [
    { id: `${appId}::e-api-pg`, source: `${appId}::api`, target: `${appId}::postgres` },
    { id: `${appId}::e-api-redis`, source: `${appId}::api`, target: `${appId}::redis` },
  ];

  return { nodes, edges };
}

export async function fetchAppGraph(appId: string, shouldFail: boolean): Promise<AppGraph> {
  await wait(550 + Math.random() * 450);
  if (shouldFail) {
    throw new Error(`Could not load the graph for "${appId}".`);
  }
  return buildGraph(appId);
}
