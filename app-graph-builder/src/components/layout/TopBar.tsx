import { Boxes, Maximize2, PanelRight } from 'lucide-react';
import { useReactFlow } from '@xyflow/react';
import { useAppStore } from '@/store/useAppStore';
import { useGraphStore } from '@/store/useGraphStore';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function TopBar() {
  const { fitView } = useReactFlow();
  const simulateError = useAppStore((s) => s.simulateError);
  const setSimulateError = useAppStore((s) => s.setSimulateError);
  const toggleMobilePanel = useAppStore((s) => s.toggleMobilePanel);
  const addServiceNode = useGraphStore((s) => s.addServiceNode);

  return (
    <header
      className={[
        'flex h-12 shrink-0 items-center justify-between',
        'border-b border-zinc-800/80',
        'bg-[#0c0d0e]',
        'px-3 sm:px-4',
        'shadow-[0_1px_3px_rgba(0,0,0,0.4)]',
      ].join(' ')}
    >
      {/* ── Identity block ── status dot · name · tag all in one pill ── */}
      <div className="flex items-center gap-2">
        {/* Logo mark */}
        <div
          className={[
            'flex h-7 w-7 items-center justify-center rounded-lg',
            'bg-pink-600 text-white',
            'shadow-[0_1px_3px_rgba(0,0,0,0.4)]',
            'ring-1 ring-pink-500/30',
          ].join(' ')}
        >
          <Boxes className="h-3.5 w-3.5" />
        </div>

        {/* Name + status — one cohesive pill */}
        <div
          className={[
            'hidden items-center gap-2 sm:flex',
            'rounded-lg border border-zinc-800/80',
            'bg-[#111213]',
            'px-3 py-1.5',
            'shadow-[0_1px_3px_rgba(0,0,0,0.4)]',
          ].join(' ')}
        >
          <span className="text-sm font-semibold tracking-tight text-zinc-100">
            App Graph
          </span>

          <span className="font-mono text-[10px] text-zinc-600">/</span>

          <span
            className={cn(
              'inline-flex items-center gap-1.5 rounded-md border px-1.5 py-0.5',
              simulateError
                ? 'border-red-500/30 bg-red-500/10 text-red-400'
                : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400',
            )}
          >
            <span
              className={cn(
                'h-1.5 w-1.5 rounded-full',
                simulateError ? 'bg-red-500' : 'bg-emerald-500',
              )}
            />
            <span className="font-mono text-[10px] font-medium uppercase tracking-widest">
              {simulateError ? 'DEGRADED' : 'STABLE'}
            </span>
          </span>
        </div>

        {/* Mobile: just the app name, no pill */}
        <span className="text-sm font-semibold text-zinc-100 sm:hidden">App Graph</span>
      </div>

      {/* ── Actions ────────────────────────────────────────────── */}
      <div className="flex items-center gap-1.5">
        <Button
          size="sm"
          variant="outline"
          onClick={() => addServiceNode()}
          className={[
            'hidden sm:inline-flex',
            'rounded-lg border-zinc-800/80 bg-transparent',
            'text-xs text-zinc-400',
            'hover:border-zinc-700 hover:bg-[#18191b] hover:text-zinc-200',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500/50',
            'transition-colors duration-150',
          ].join(' ')}
        >
          + Add Node
        </Button>

        <Button
          size="sm"
          variant="outline"
          onClick={() => fitView({ duration: 300, padding: 0.2 })}
          className={[
            'rounded-lg border-zinc-800/80 bg-transparent',
            'text-xs text-zinc-400',
            'hover:border-zinc-700 hover:bg-[#18191b] hover:text-zinc-200',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500/50',
            'transition-colors duration-150',
          ].join(' ')}
        >
          <Maximize2 className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Fit</span>
        </Button>

        <Button
          size="sm"
          variant={simulateError ? 'destructive' : 'outline'}
          onClick={() => setSimulateError(!simulateError)}
          className={cn(
            'rounded-lg text-xs transition-colors duration-150',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500/50',
            simulateError
              ? 'border-red-500/30 bg-red-500/10 text-red-400 hover:bg-red-500/20'
              : 'border-zinc-800/80 bg-transparent text-zinc-400 hover:border-zinc-700 hover:bg-[#18191b] hover:text-zinc-200',
          )}
        >
          {simulateError ? 'Errors: On' : 'Errors: Off'}
        </Button>

        <Button
          size="sm"
          variant="outline"
          className={[
            'lg:hidden',
            'rounded-lg border-zinc-800/80 bg-transparent',
            'text-zinc-400',
            'hover:border-zinc-700 hover:bg-[#18191b] hover:text-zinc-200',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500/50',
            'transition-colors duration-150',
          ].join(' ')}
          onClick={toggleMobilePanel}
          aria-label="Open panel"
        >
          <PanelRight className="h-3.5 w-3.5" />
        </Button>
      </div>
    </header>
  );
}
