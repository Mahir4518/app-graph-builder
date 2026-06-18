import { useEffect } from 'react';
import { useApps } from '@/api/queries';
import { useAppStore } from '@/store/useAppStore';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function AppsList() {
  const { data, isLoading, isError, refetch } = useApps();
  const selectedAppId = useAppStore((s) => s.selectedAppId);
  const setSelectedAppId = useAppStore((s) => s.setSelectedAppId);

  // Auto-select the first app once the list loads, so the canvas has
  // something to show without requiring an extra click.
  useEffect(() => {
    if (data && data.length > 0 && selectedAppId === null) {
      setSelectedAppId(data[0].id);
    }
  }, [data, selectedAppId, setSelectedAppId]);

  if (isLoading) {
    return (
      <div className="space-y-1.5 px-2 pb-2 pt-1">
        {Array.from({ length: 4 }).map((_, i) => (
          /* Skeleton: card bg + elevation token, not ad-hoc */
          <Skeleton
            key={i}
            className={[
              'h-8 w-full rounded-lg',
              'bg-[#111213]',
              'border border-zinc-800/80',
              'shadow-[0_1px_3px_rgba(0,0,0,0.4)]',
              /* Override the default animate-pulse bg so the shimmer reads on #0c0d0e */
              '!bg-[#111213]',
            ].join(' ')}
          />
        ))}
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="space-y-2 px-2 pb-2 pt-1">
        {/* Error panel — elevation token, desaturated rose */}
        <Alert
          variant="destructive"
          className={[
            'rounded-lg',
            'border border-zinc-800/80',
            'bg-[#111213]',
            'shadow-[0_1px_3px_rgba(0,0,0,0.4)]',
            /* Keep rose but slightly more muted */
            'text-rose-400/90',
            '[&_h5]:text-rose-400/90',
            '[&_p]:text-rose-400/70',
          ].join(' ')}
        >
          <AlertTitle>Couldn&apos;t load apps</AlertTitle>
          <AlertDescription>The apps service did not respond. Try again.</AlertDescription>
        </Alert>

        <Button
          size="sm"
          variant="outline"
          onClick={() => refetch()}
          className={[
            'w-full rounded-lg',
            'border-zinc-800/80 bg-transparent',
            'text-xs text-zinc-400',
            'hover:border-zinc-700 hover:bg-[#18191b] hover:text-zinc-200',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500/50',
            'transition-colors duration-150',
          ].join(' ')}
        >
          Retry
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-0.5 px-2 pb-2 pt-1">
      {data.map((app) => (
        <button
          key={app.id}
          type="button"
          onClick={() => setSelectedAppId(app.id)}
          className={cn(
            'flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-left',
            'text-xs text-zinc-400',
            'border border-transparent',
            'transition-colors duration-150',
            'hover:bg-[#18191b] hover:text-zinc-200',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500/50',
            /* Selected: spec tokens */
            selectedAppId === app.id && [
              'border-pink-500/40',
              'bg-[#18191b]',
              'text-zinc-100',
              'font-medium',
            ],
          )}
        >
          <span className="text-sm leading-none">{app.icon}</span>
          <span className="truncate">{app.name}</span>

          {/* Active dot indicator */}
          {selectedAppId === app.id && (
            <span className="ml-auto h-1.5 w-1.5 shrink-0 rounded-full bg-pink-500" />
          )}
        </button>
      ))}
    </div>
  );
}
