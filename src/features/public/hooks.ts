/**
 * Public feature hooks
 * Used by waiting room display screens
 */

import { useQuery } from "@tanstack/react-query";
import { publicApi } from "./api";

const PUBLIC_QUERY_KEYS = {
  queueState: (queueId: string) => ["public", "queueState", queueId],
  queueMonitor: (queueId: string) => ["public", "queueMonitor", queueId],
};

/**
 * Hook to fetch queue state with aggressive polling (2 seconds)
 * Used by public waiting room displays
 */
export function usePublicQueueState(queueId: string) {
  return useQuery({
    queryKey: PUBLIC_QUERY_KEYS.queueState(queueId),
    queryFn: () => publicApi.getQueueState(queueId),
    staleTime: 2000, // 2 seconds
    refetchInterval: 2000, // Poll every 2 seconds for real-time effect
    retry: 2,
  });
}

/**
 * Hook to fetch queue monitor with polling
 * Shows KPIs like wait time, occupancy, room status
 */
export function usePublicQueueMonitor(queueId: string) {
  return useQuery({
    queryKey: PUBLIC_QUERY_KEYS.queueMonitor(queueId),
    queryFn: () => publicApi.getQueueMonitor(queueId),
    staleTime: 3000, // 3 seconds
    refetchInterval: 3000, // Poll every 3 seconds
    retry: 2,
  });
}
