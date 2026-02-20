/**
 * Reception feature hooks
 */

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { receptionApi } from "./api";
import { CheckInPatientRequest } from "@/types/api";
import { AppError } from "@/types/errors";
import { useAlertStore } from "@/store/alert-store";
import { handleError } from "@/services/error-handler";
import { SUCCESS_MESSAGES } from "@/config/constants";

const RECEPTION_QUERY_KEYS = {
  queueState: (queueId: string) => ["reception", "queueState", queueId],
  queueMonitor: (queueId: string) => ["reception", "queueMonitor", queueId],
};

/**
 * Hook to check in a patient
 */
export function useCheckInPatient() {
  const queryClient = useQueryClient();
  const { addAlert } = useAlertStore();

  return useMutation({
    mutationFn: (data: CheckInPatientRequest) =>
      receptionApi.checkInPatient(data),

    onSuccess: (data) => {
      // Invalidate queue state queries
      queryClient.invalidateQueries({
        predicate: (query) =>
          query.queryKey[0] === "reception" &&
          (query.queryKey[1] === "queueState" ||
            query.queryKey[1] === "queueMonitor"),
      });

      addAlert({
        type: "success",
        message: SUCCESS_MESSAGES.PATIENT_REGISTERED,
        duration: 5000,
      });
    },

    onError: (error) => {
      const errorInfo = handleError(error);
      addAlert({
        type: "error",
        message: errorInfo.userMessage,
        duration: 5000,
      });
    },
  });
}

/**
 * Hook to fetch queue state (with polling)
 */
export function useQueueState(
  queueId: string,
  options?: { enabled?: boolean },
) {
  return useQuery({
    queryKey: RECEPTION_QUERY_KEYS.queueState(queueId),
    queryFn: () => receptionApi.getQueueState(queueId),
    staleTime: 5000, // 5 seconds
    refetchInterval: (query) =>
      query.state.status === "success" ? 5000 : false,
    enabled: options?.enabled !== false,
    retry: (failureCount, error) => {
      if (error instanceof AppError && error.statusCode === 404) {
        return false;
      }

      return failureCount < 3;
    },
  });
}

/**
 * Hook to fetch queue monitor (with polling)
 */
export function useQueueMonitor(
  queueId: string,
  options?: { enabled?: boolean },
) {
  return useQuery({
    queryKey: RECEPTION_QUERY_KEYS.queueMonitor(queueId),
    queryFn: () => receptionApi.getQueueMonitor(queueId),
    staleTime: 5000, // 5 seconds
    refetchInterval: 5000, // Poll every 5 seconds
    enabled: options?.enabled !== false,
    retry: 3,
  });
}
