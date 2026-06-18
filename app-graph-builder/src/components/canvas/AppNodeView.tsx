import { useEffect, useRef, useState } from 'react';
import { Database, Server } from 'lucide-react';
import { Handle, Position, type NodeProps } from '@xyflow/react';
import { cn } from '@/lib/utils';
import type { AppNode, NodeStatus } from '@/types';

/* ── Status config ───────────────────────────────────────────── */
const STATUS_DOT_COLOR: Record<NodeStatus, string> = {
  healthy:  'bg-emerald-500',
  degraded: 'bg-amber-500',
  down:     'bg-red-500',
};

const STATUS_LABEL: Record<NodeStatus, string> = {
  healthy:  'Healthy',
  degraded: 'Degraded',
  down:     'Down',
};

/* All three statuses get a pulse — healthy is gentle, degraded/down are faster */
const STATUS_PING_CLASS: Record<NodeStatus, string> = {
  healthy:  'animate-status-ping opacity-40',
  degraded: 'animate-status-ping opacity-60',
  down:     'animate-status-ping opacity-75',
};

function StatusDot({ status }: { status: NodeStatus }) {
  const color = STATUS_DOT_COLOR[status];
  return (
    <span className="relative flex h-2 w-2 shrink-0 items-center justify-center">
      {/* All statuses ping — intensity varies via opacity */}
      <span
        className={cn(
          'absolute inline-flex h-full w-full rounded-full',
          color,
          STATUS_PING_CLASS[status],
        )}
      />
      <span className={cn('relative inline-flex h-2 w-2 rounded-full', color)} />
    </span>
  );
}

/* ── Live telemetry metric ───────────────────────────────────── */
/**
 * Signature detail: randomly nudges the displayed CPU value ±2 every 3 s
 * so nodes feel like real infrastructure monitoring, not a static mockup.
 * Range is clamped 1–99. Initialised from props.data.value; any external
 * prop change (user drags the slider) overrides the local nudge.
 */
function LiveMetric({ value }: { value: number }) {
  const [display, setDisplay] = useState(value);
  const [animKey, setAnimKey] = useState(0);
  const externalRef = useRef(value);

  /* Sync external prop changes (slider / inspector edits) */
  useEffect(() => {
    if (value !== externalRef.current) {
      externalRef.current = value;
      setDisplay(value);
      setAnimKey((k) => k + 1);
    }
  }, [value]);

  /* Autonomous live-nudge every 3 s */
  useEffect(() => {
    const id = setInterval(() => {
      setDisplay((prev) => {
        const delta = Math.random() < 0.5 ? -2 : 2;
        const next = Math.min(99, Math.max(1, prev + delta));
        setAnimKey((k) => k + 1);
        return next;
      });
    }, 3000);
    return () => clearInterval(id);
  }, []);

  return (
    <span
      key={animKey}
      className="animate-tick font-mono text-[10px] tabular-nums text-zinc-400"
    >
      {display}%
    </span>
  );
}

/* ── Handle — ring style ─────────────────────────────────────── */
const handleBase = [
  /* 3 px larger than the 8 px CSS default → explicit 11 px */
  '!h-[11px] !w-[11px]',
  '!rounded-full',
  /* Ring approach: transparent bg + coloured border so it reads as a ring */
  '!border-2 !border-zinc-700',
  '!bg-[#090a0b]',
  'transition-all duration-150',
  'hover:!border-pink-500 hover:!scale-125 hover:!bg-pink-500/20',
].join(' ');

/* ── Card ────────────────────────────────────────────────────── */
export function AppNodeView({ data, selected }: NodeProps<AppNode>) {
  const Icon = data.kind === 'database' ? Database : Server;
  const kindLabel = data.kind === 'database' ? 'DB' : 'SVC';

  const iconBg =
    data.kind === 'database'
      ? 'bg-sky-500/10 text-sky-400'
      : 'bg-violet-500/10 text-violet-400';

  return (
    <div
      className={cn(
        /* Card base — card bg + elevation token */
        'relative flex min-w-[192px] flex-col rounded-xl',
        'bg-[#111213]',
        'border border-zinc-800/80',
        'shadow-[0_1px_3px_rgba(0,0,0,0.4)]',
        'transition-shadow duration-150',
        /* Selected: swap border + ring for pink accent */
        selected
          ? 'border-pink-500/40 ring-1 ring-pink-500/30 ring-offset-0 shadow-[0_0_0_1px_rgba(236,72,153,0.2),0_2px_8px_rgba(0,0,0,0.5)]'
          : 'hover:border-zinc-700 hover:shadow-[0_2px_8px_rgba(0,0,0,0.5)]',
        /* Left-edge accent strip when selected */
        selected &&
          'before:absolute before:inset-y-0 before:left-0 before:w-0.5 before:rounded-l-xl before:bg-pink-500',
      )}
    >
      {/* Target handle — top */}
      <Handle
        type="target"
        position={Position.Top}
        className={cn(handleBase, '!-top-[6px]')}
      />

      {/* ── Header: kind badge + live CPU ──────────────────── */}
      <div className="flex items-center justify-between border-b border-zinc-800/60 px-3 py-2">
        <div className="flex items-center gap-1.5">
          <span
            className={cn(
              'flex h-5 w-5 shrink-0 items-center justify-center rounded-md',
              iconBg,
            )}
          >
            <Icon className="h-3 w-3" />
          </span>
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-zinc-500">
            {kindLabel}
          </span>
        </div>

        <LiveMetric value={data.value} />
      </div>

      {/* ── Body: label + status ───────────────────────────── */}
      <div className="flex items-center justify-between gap-2 px-3 py-2.5">
        <span className="truncate text-sm font-medium leading-tight text-zinc-100">
          {data.label}
        </span>

        <div className="flex shrink-0 items-center gap-1.5">
          <StatusDot status={data.status} />
          <span className="text-[10px] text-zinc-500">{STATUS_LABEL[data.status]}</span>
        </div>
      </div>

      {/* Source handle — bottom */}
      <Handle
        type="source"
        position={Position.Bottom}
        className={cn(handleBase, '!-bottom-[6px]')}
      />
    </div>
  );
}
