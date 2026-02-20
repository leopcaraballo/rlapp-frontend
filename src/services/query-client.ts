/**
 * TanStack Query configuration
 */

import { QueryClient, DefaultOptions } from "@tanstack/react-query";
import { env } from "@/config/env";

const queryConfig: DefaultOptions = {
  queries: {
    // Stale time: how long before data is considered stale
    staleTime: env.pollingInterval,

    // GC time: how long to keep unused data in cache
    gcTime: 5 * 60 * 1000, // 5 minutes

    // Retry configuration
    retry: (failureCount, error: any) => {
      // Don't retry on 4xx errors except timeout
      if (error?.statusCode >= 400 && error?.statusCode < 500) {
        return false;
      }
      // Retry max 3 times for retriable errors
      return failureCount < 3;
    },

    retryDelay: (attemptIndex) => {
      return Math.min(1000 * 2 ** attemptIndex, 30000);
    },

    // Enabled/disabled based on environment
    enabled: !env.isDevelopment || true, // Always enabled for now
  },

  mutations: {
    // Retry mutations up to 2 times
    retry: (failureCount, error: any) => {
      if (error?.statusCode >= 400 && error?.statusCode < 500) {
        return false;
      }
      return failureCount < 2;
    },

    retryDelay: (attemptIndex) => {
      return Math.min(500 * 2 ** attemptIndex, 10000);
    },
  },
};

/**
 * Create and configure QueryClient
 */
export const createQueryClient = () => {
  return new QueryClient({
    defaultOptions: queryConfig,
  });
};

// Export singleton for client-side
export const queryClient = createQueryClient();
