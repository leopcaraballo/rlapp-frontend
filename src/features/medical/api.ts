/**
 * Medical feature API layer
 */

import { apiClient } from "@/services/api-client";
import { API_ENDPOINTS } from "@/config/constants";
import {
  ClaimNextPatientRequest,
  ClaimNextPatientResponse,
  CallPatientRequest,
  CallPatientResponse,
  CompleteAttentionRequest,
  CompleteAttentionResponse,
  MarkAbsentAtConsultationRequest,
  MarkAbsentAtConsultationResponse,
  ActivateConsultingRoomRequest,
  ActivateConsultingRoomResponse,
  DeactivateConsultingRoomRequest,
  DeactivateConsultingRoomResponse,
  NextTurnView,
  RecentAttentionRecordView,
} from "@/types/api";

type BackendRecentAttentionRecord = {
  patientId: string;
  patientName: string;
  consultationType: string;
  completedAt: string;
  outcome?: string;
};

export const medicalApi = {
  /**
   * Claim next patient for consultation
   */
  claimNext: async (
    data: ClaimNextPatientRequest,
  ): Promise<ClaimNextPatientResponse> => {
    return apiClient.post(API_ENDPOINTS.MEDICAL.CALL_NEXT, data);
  },

  /**
   * Call patient to consultation
   */
  callPatient: async (
    data: CallPatientRequest,
  ): Promise<CallPatientResponse> => {
    return apiClient.post(API_ENDPOINTS.MEDICAL.CALL_PATIENT, data);
  },

  /**
   * Complete attention
   */
  completeAttention: async (
    data: CompleteAttentionRequest,
  ): Promise<CompleteAttentionResponse> => {
    return apiClient.post(API_ENDPOINTS.MEDICAL.COMPLETE_ATTENTION, {
      queueId: data.queueId,
      patientId: data.patientId,
      actor: data.actor,
      outcome: data.diagnosis,
      notes: data.notes,
    });
  },

  /**
   * Mark patient as absent at consultation
   */
  markAbsent: async (
    data: MarkAbsentAtConsultationRequest,
  ): Promise<MarkAbsentAtConsultationResponse> => {
    return apiClient.post(API_ENDPOINTS.MEDICAL.MARK_ABSENT, data);
  },

  /**
   * Activate consulting room
   */
  activateRoom: async (
    data: ActivateConsultingRoomRequest,
  ): Promise<ActivateConsultingRoomResponse> => {
    return apiClient.post(API_ENDPOINTS.MEDICAL.ACTIVATE_ROOM, data);
  },

  /**
   * Deactivate consulting room
   */
  deactivateRoom: async (
    data: DeactivateConsultingRoomRequest,
  ): Promise<DeactivateConsultingRoomResponse> => {
    return apiClient.post(API_ENDPOINTS.MEDICAL.DEACTIVATE_ROOM, data);
  },

  /**
   * Get next turn
   */
  getNextTurn: async (queueId: string): Promise<NextTurnView> => {
    return apiClient.get(API_ENDPOINTS.WAITING_ROOM.NEXT_TURN(queueId));
  },

  /**
   * Get recent attention history
   */
  getRecentHistory: async (
    queueId: string,
  ): Promise<RecentAttentionRecordView[]> => {
    const response = await apiClient.get<BackendRecentAttentionRecord[]>(
      API_ENDPOINTS.WAITING_ROOM.RECENT_HISTORY(queueId),
    );

    return response.map((item) => ({
      patientId: item.patientId,
      patientName: item.patientName,
      consultationType: item.consultationType as
        | "General"
        | "Dental"
        | "Surgery",
      startTime: item.completedAt,
      endTime: item.completedAt,
      duration: 0,
      status: item.outcome || "completed",
      actor: undefined,
    }));
  },
};
