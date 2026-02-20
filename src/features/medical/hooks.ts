/**
 * Medical feature hooks
 */

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { medicalApi } from "./api";
import {
  ClaimNextPatientRequest,
  CallPatientRequest,
  CompleteAttentionRequest,
  MarkAbsentAtConsultationRequest,
  ActivateConsultingRoomRequest,
  DeactivateConsultingRoomRequest,
} from "@/types/api";
import { useAlertStore } from "@/store/alert-store";
import { handleError } from "@/services/error-handler";
import { SUCCESS_MESSAGES } from "@/config/constants";

const MEDICAL_QUERY_KEYS = {
  nextTurn: (queueId: string) => ["medical", "nextTurn", queueId],
  recentHistory: (queueId: string) => ["medical", "recentHistory", queueId],
};

/**
 * Hook to claim next patient
 */
export function useClaimNext() {
  const queryClient = useQueryClient();
  const { addAlert } = useAlertStore();

  return useMutation({
    mutationFn: (data: ClaimNextPatientRequest) => medicalApi.claimNext(data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        predicate: (query) =>
          query.queryKey[0] === "medical" || query.queryKey[0] === "reception",
      });

      addAlert({
        type: "success",
        message: SUCCESS_MESSAGES.PATIENT_CALLED,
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
 * Hook to complete attention
 */
export function useCompleteAttention() {
  const queryClient = useQueryClient();
  const { addAlert } = useAlertStore();

  return useMutation({
    mutationFn: (data: CompleteAttentionRequest) =>
      medicalApi.completeAttention(data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        predicate: (query) =>
          query.queryKey[0] === "medical" || query.queryKey[0] === "reception",
      });

      addAlert({
        type: "success",
        message: SUCCESS_MESSAGES.ATTENTION_COMPLETED,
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
 * Hook to activate consulting room
 */
export function useActivateRoom() {
  const queryClient = useQueryClient();
  const { addAlert } = useAlertStore();

  return useMutation({
    mutationFn: (data: ActivateConsultingRoomRequest) =>
      medicalApi.activateRoom(data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        predicate: (query) => query.queryKey[0] === "medical",
      });

      addAlert({
        type: "success",
        message: SUCCESS_MESSAGES.ROOM_ACTIVATED,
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
 * Hook to get next turn
 */
export function useNextTurn(queueId: string, options?: { enabled?: boolean }) {
  return useQuery({
    queryKey: MEDICAL_QUERY_KEYS.nextTurn(queueId),
    queryFn: () => medicalApi.getNextTurn(queueId),
    staleTime: 5000,
    refetchInterval: 5000,
    enabled: options?.enabled !== false,
    retry: 3,
  });
}

/**
 * Hook to get recent history
 */
export function useRecentHistory(
  queueId: string,
  options?: { enabled?: boolean },
) {
  return useQuery({
    queryKey: MEDICAL_QUERY_KEYS.recentHistory(queueId),
    queryFn: () => medicalApi.getRecentHistory(queueId),
    staleTime: 10000,
    refetchInterval: 10000,
    enabled: options?.enabled !== false,
    retry: 3,
  });
}
