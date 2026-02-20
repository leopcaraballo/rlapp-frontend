/**
 * Cashier feature hooks
 */

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { cashierApi } from "./api";
import {
  CallNextCashierRequest,
  ValidatePaymentRequest,
  MarkPaymentPendingRequest,
  MarkAbsentAtCashierRequest,
  CancelByPaymentRequest,
} from "@/types/api";
import { useAlertStore } from "@/store/alert-store";
import { handleError } from "@/services/error-handler";
import { SUCCESS_MESSAGES } from "@/config/constants";

const CASHIER_QUERY_KEYS = {
  nextTurn: (queueId: string) => ["cashier", "nextTurn", queueId],
};

/**
 * Hook to call next patient
 */
export function useCallNext() {
  const queryClient = useQueryClient();
  const { addAlert } = useAlertStore();

  return useMutation({
    mutationFn: (data: CallNextCashierRequest) => cashierApi.callNext(data),

    onSuccess: (data) => {
      queryClient.invalidateQueries({
        predicate: (query) =>
          query.queryKey[0] === "cashier" || query.queryKey[0] === "reception",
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
 * Hook to validate payment
 */
export function useValidatePayment() {
  const queryClient = useQueryClient();
  const { addAlert } = useAlertStore();

  return useMutation({
    mutationFn: (data: ValidatePaymentRequest) =>
      cashierApi.validatePayment(data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        predicate: (query) =>
          query.queryKey[0] === "cashier" || query.queryKey[0] === "reception",
      });

      addAlert({
        type: "success",
        message: SUCCESS_MESSAGES.PAYMENT_VALIDATED,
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
 * Hook to mark payment as pending
 */
export function useMarkPaymentPending() {
  const queryClient = useQueryClient();
  const { addAlert } = useAlertStore();

  return useMutation({
    mutationFn: (data: MarkPaymentPendingRequest) =>
      cashierApi.markPaymentPending(data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        predicate: (query) =>
          query.queryKey[0] === "cashier" || query.queryKey[0] === "reception",
      });

      addAlert({
        type: "success",
        message: SUCCESS_MESSAGES.PAYMENT_MARKED_PENDING,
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
 * Hook to mark patient as absent
 */
export function useMarkAbsent() {
  const queryClient = useQueryClient();
  const { addAlert } = useAlertStore();

  return useMutation({
    mutationFn: (data: MarkAbsentAtCashierRequest) =>
      cashierApi.markAbsent(data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        predicate: (query) =>
          query.queryKey[0] === "cashier" || query.queryKey[0] === "reception",
      });

      addAlert({
        type: "success",
        message: SUCCESS_MESSAGES.PATIENT_MARKED_ABSENT,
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
    queryKey: CASHIER_QUERY_KEYS.nextTurn(queueId),
    queryFn: () => cashierApi.getNextTurn(queueId),
    staleTime: 5000,
    refetchInterval: 5000,
    enabled: options?.enabled !== false,
    retry: 3,
  });
}
