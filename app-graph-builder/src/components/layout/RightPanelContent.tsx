import { AppsList } from '@/components/apps/AppsList';
import { NodeInspector } from '@/components/inspector/NodeInspector';

// Shared body for the right panel, rendered both in the static desktop
// <aside> and inside the mobile <Sheet>, so the two never drift apart.
export function RightPanelContent() {
  return (
    <div className="flex h-full flex-col">
      {/* ── Apps section ─────────────────────────────────── */}
      <div className="border-b border-border">
        <div className="px-3 pt-3 pb-1">
          <span className="font-mono text-2xs font-medium uppercase tracking-widest text-muted-foreground">
            Apps
          </span>
        </div>
        <AppsList />
      </div>

      {/* ── Node inspector section ───────────────────────── */}
      <div className="flex-1 overflow-y-auto">
        <NodeInspector />
      </div>
    </div>
  );
}
