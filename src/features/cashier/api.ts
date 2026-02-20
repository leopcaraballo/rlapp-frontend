/**
 * Cashier feature API layer
 */

import { apiClient } from "@/services/api-client";
import { API_ENDPOINTS } from "@/config/constants";
import {
  CallNextCashierRequest,
  CallNextCashierResponse,
  ValidatePaymentRequest,
  ValidatePaymentResponse,
  MarkPaymentPendingRequest,
  MarkPaymentPendingResponse,
  MarkAbsentAtCashierRequest,
  MarkAbsentAtCashierResponse,
  CancelByPaymentRequest,
  CancelByPaymentResponse,
  NextTurnView,
} from "@/types/api";

export const cashierApi = {
  /**
   * Call next patient at cashier
   */
  callNext: async (
    data: CallNextCashierRequest,
  ): Promise<CallNextCashierResponse> => {
    return apiClient.post(API_ENDPOINTS.CASHIER.CALL_NEXT, data);
  },

  /**
   * Validate patient payment
   */
  validatePayment: async (
    data: ValidatePaymentRequest,
  ): Promise<ValidatePaymentResponse> => {
    return apiClient.post(API_ENDPOINTS.CASHIER.VALIDATE_PAYMENT, data);
  },

  /**
   * Mark payment as pending
   */
  markPaymentPending: async (
    data: MarkPaymentPendingRequest,
  ): Promise<MarkPaymentPendingResponse> => {
    return apiClient.post(API_ENDPOINTS.CASHIER.MARK_PAYMENT_PENDING, data);
  },

  /**
   * Mark patient as absent at cashier
   */
  markAbsent: async (
    data: MarkAbsentAtCashierRequest,
  ): Promise<MarkAbsentAtCashierResponse> => {
    return apiClient.post(API_ENDPOINTS.CASHIER.MARK_ABSENT, data);
  },

  /**
   * Cancel patient by payment policy
   */
  cancelPayment: async (
    data: CancelByPaymentRequest,
  ): Promise<CancelByPaymentResponse> => {
    return apiClient.post(API_ENDPOINTS.CASHIER.CANCEL_PAYMENT, data);
  },

  /**
   * Get next turn
   */
  getNextTurn: async (queueId: string): Promise<NextTurnView> => {
    return apiClient.get(API_ENDPOINTS.WAITING_ROOM.NEXT_TURN(queueId));
  },
};
