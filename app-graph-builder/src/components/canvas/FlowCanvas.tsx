import { useCallback, useEffect, type MouseEvent } from 'react';
import {
  Background,
  BackgroundVariant,
  Controls,
  ReactFlow,
  applyEdgeChanges,
  applyNodeChanges,
  addEdge,
  useReactFlow,
  type OnConnect,
  type OnEdgesChange,
  type OnNodesChange,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { Loader2 } from 'lucide-react';
import { useAppGraph } from '@/api/queries';
import { useAppStore } from '@/store/useAppStore';
import { useGraphStore } from '@/store/useGraphStore';
import { Button } from '@/components/ui/button';
import { AppNodeView } from '@/components/canvas/AppNodeView';
import type { AppNode } from '@/types';

// Defined once at module scope — recreating this object every render
// would make ReactFlow re-mount node components unnecessarily.
const nodeTypes = { app: AppNodeView };

function CenterMessage({
  message,
  showSpinner,
  onRetry,
}: {
  message: string;
  showSpinner?: boolean;
  onRetry?: () => void;
}) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 text-sm text-muted-foreground">
      {showSpinner && <Loader2 className="h-5 w-5 animate-spin text-primary/60" />}
      <p className="t-sm text-muted-foreground">{message}</p>
      {onRetry && (
        <Button size="sm" variant="outline" onClick={onRetry}>
          Retry
        </Button>
      )}
    </div>
  );
}

export function FlowCanvas() {
  const selectedAppId = useAppStore((s) => s.selectedAppId);
  const setSelectedNodeId = useAppStore((s) => s.setSelectedNodeId);
  const setMobilePanelOpen = useAppStore((s) => s.setMobilePanelOpen);

  const { data, isLoading, isError, refetch } = useAppGraph(selectedAppId);

  const nodes = useGraphStore((s) => s.nodes);
  const edges = useGraphStore((s) => s.edges);
  const setGraph = useGraphStore((s) => s.setGraph);
  const setNodes = useGraphStore((s) => s.setNodes);
  const setEdges = useGraphStore((s) => s.setEdges);

  const { fitView } = useReactFlow();

  // When a fresh graph arrives (new app selected, or a refetch), replace
  // the editable graph in the store and re-fit the viewport.
  useEffect(() => {
    if (data) {
      setGraph(data.nodes, data.edges);
      setSelectedNodeId(null);
      const raf = requestAnimationFrame(() => fitView({ duration: 300, padding: 0.2 }));
      return () => cancelAnimationFrame(raf);
    }
    return undefined;
  }, [data, setGraph, setSelectedNodeId, fitView]);

  const onNodesChange: OnNodesChange<AppNode> = useCallback(
    (changes) => setNodes(applyNodeChanges(changes, nodes)),
    [nodes, setNodes],
  );

  const onEdgesChange: OnEdgesChange = useCallback(
    (changes) => setEdges(applyEdgeChanges(changes, edges)),
    [edges, setEdges],
  );

  const onConnect: OnConnect = useCallback(
    (connection) => setEdges(addEdge(connection, edges)),
    [edges, setEdges],
  );

  const handleNodeClick = useCallback(
    (_: MouseEvent, node: AppNode) => {
      setSelectedNodeId(node.id);
      setMobilePanelOpen(true);
    },
    [setSelectedNodeId, setMobilePanelOpen],
  );

  const handlePaneClick = useCallback(() => setSelectedNodeId(null), [setSelectedNodeId]);

  if (!selectedAppId) {
    return <CenterMessage message="Select an app from the right panel to load its graph." />;
  }
  if (isLoading) {
    return <CenterMessage message="Loading graph…" showSpinner />;
  }
  if (isError) {
    return <CenterMessage message="Failed to load the graph for this app." onRetry={() => refetch()} />;
  }

  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      nodeTypes={nodeTypes}
      onNodesChange={onNodesChange}
      onEdgesChange={onEdgesChange}
      onConnect={onConnect}
      onNodeClick={handleNodeClick}
      onPaneClick={handlePaneClick}
      deleteKeyCode={['Backspace', 'Delete']}
      fitView
      proOptions={{ hideAttribution: true }}
      defaultEdgeOptions={{
        style: { strokeWidth: 1.5 },
        animated: false,
      }}
    >
      {/* Dot grid on the deepest surface — quiet, just enough to orient */}
      <Background
        variant={BackgroundVariant.Dots}
        gap={20}
        size={1}
        color="hsl(222 10% 22%)"
        style={{ backgroundColor: 'hsl(var(--background))' }}
      />
      <Controls showInteractive={false} />
    </ReactFlow>
  );
}
