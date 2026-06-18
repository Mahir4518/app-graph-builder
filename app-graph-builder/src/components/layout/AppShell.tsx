import { TopBar } from '@/components/layout/TopBar';
import { LeftRail } from '@/components/layout/LeftRail';
import { RightPanel } from '@/components/layout/RightPanel';
import { FlowCanvas } from '@/components/canvas/FlowCanvas';

export function AppShell() {
  return (
    <div className="flex h-full flex-col">
      <TopBar />
      <div className="flex flex-1 overflow-hidden">
        <LeftRail />
        {/* Canvas sits on the deepest background layer */}
        <main className="relative flex-1 bg-background">
          <FlowCanvas />
        </main>
        <RightPanel />
      </div>
    </div>
  );
}
