import { useQuery } from '@tanstack/react-query';
import { fetchAppGraph, fetchApps } from '@/api/mockApi';
import { useAppStore } from '@/store/useAppStore';

export const appsQueryKey = ['apps'] as const;
export const appGraphQueryKey = (appId: string | null) => ['apps', appId, 'graph'] as const;

export function useApps() {
  const simulateError = useAppStore((s) => s.simulateError);

  return useQuery({
    queryKey: appsQueryKey,
    queryFn: () => fetchApps(simulateError),
  });
}

export function useAppGraph(appId: string | null) {
  const simulateError = useAppStore((s) => s.simulateError);

  return useQuery({
    queryKey: appGraphQueryKey(appId),
    queryFn: () => fetchAppGraph(appId as string, simulateError),
    enabled: appId !== null,
  });
}
