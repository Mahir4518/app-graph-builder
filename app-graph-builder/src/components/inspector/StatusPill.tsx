import { cn } from '@/lib/utils';
import type { NodeStatus } from '@/types';

const STATUS_CONFIG: Record<
  NodeStatus,
  { label: string; dot: string; pill: string }
> = {
  healthy: {
    label: 'Healthy',
    dot:   'bg-emerald-500',
    pill:  'border-emerald-500/25 bg-emerald-500/10 text-emerald-400',
  },
  degraded: {
    label: 'Degraded',
    dot:   'bg-amber-500',
    pill:  'border-amber-500/25 bg-amber-500/10 text-amber-400',
  },
  down: {
    label: 'Down',
    dot:   'bg-red-500',
    pill:  'border-red-500/25 bg-red-500/10 text-red-400',
  },
};

export function StatusPill({
  status,
  className,
}: {
  status: NodeStatus;
  className?: string;
}) {
  const { label, dot, pill } = STATUS_CONFIG[status];
  const pulse = status !== 'healthy';

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5',
        'font-sans text-xs font-medium',
        pill,
        className,
      )}
    >
      {/* Status dot with conditional pulse */}
      <span className="relative flex h-1.5 w-1.5 shrink-0 items-center justify-center">
        {pulse && (
          <span
            className={cn(
              'absolute inline-flex h-full w-full rounded-full opacity-60 animate-status-ping',
              dot,
            )}
          />
        )}
        <span className={cn('relative inline-flex h-1.5 w-1.5 rounded-full', dot)} />
      </span>
      {label}
    </span>
  );
}
