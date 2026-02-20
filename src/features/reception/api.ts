/**
 * Reception feature API layer
 */

import { apiClient } from "@/services/api-client";
import { API_ENDPOINTS } from "@/config/constants";
import {
  CheckInPatientRequest,
  CheckInPatientResponse,
  QueueStateView,
  WaitingRoomMonitorView,
} from "@/types/api";

type BackendQueueStateResponse = {
  queueId: string;
  currentCount: number;
  maxCapacity: number;
  patientsInQueue: Array<{
    patientId: string;
    patientName: string;
    priority: string;
    waitTimeMinutes: number;
  }>;
  projectedAt: string;
};

type BackendMonitorResponse = {
  queueId: string;
  totalPatientsWaiting: number;
  highPriorityCount: number;
  normalPriorityCount: number;
  lowPriorityCount: number;
  averageWaitTimeMinutes: number;
  utilizationPercentage: number;
};

const mapQueueState = (
  response: BackendQueueStateResponse,
): QueueStateView => ({
  queueId: response.queueId,
  capacity: response.maxCapacity,
  currentSize: response.currentCount,
  patients: response.patientsInQueue.map((patient, index) => ({
    patientId: patient.patientId,
    patientName: patient.patientName,
    priority: patient.priority as "High" | "Medium" | "Low",
    consultationType: "General",
    status: "waiting",
    position: index + 1,
    estimatedWaitTime: patient.waitTimeMinutes,
  })),
  lastUpdated: response.projectedAt,
  isOperating: true,
});

const mapMonitor = (
  response: BackendMonitorResponse,
): WaitingRoomMonitorView => ({
  queueId: response.queueId,
  totalPatients: response.totalPatientsWaiting,
  patientsByPriority: {
    high: response.highPriorityCount,
    medium: response.normalPriorityCount,
    low: response.lowPriorityCount,
  },
  capacity: 0,
  occupancyRate: response.utilizationPercentage / 100,
  averageWaitTime: response.averageWaitTimeMinutes,
  maxWaitTime: response.averageWaitTimeMinutes,
  completedToday: 0,
});

export const receptionApi = {
  /**
   * Check in a patient to the queue
   */
  checkInPatient: async (
    data: CheckInPatientRequest,
  ): Promise<CheckInPatientResponse> => {
    return apiClient.post(API_ENDPOINTS.RECEPTION.REGISTER, data);
  },

  /**
   * Get queue state (detailed view)
   */
  getQueueState: async (queueId: string): Promise<QueueStateView> => {
    const response = await apiClient.get<BackendQueueStateResponse>(
      API_ENDPOINTS.WAITING_ROOM.QUEUE_STATE(queueId),
    );

    return mapQueueState(response);
  },

  /**
   * Get queue monitor (KPI dashboard)
   */
  getQueueMonitor: async (queueId: string): Promise<WaitingRoomMonitorView> => {
    const response = await apiClient.get<BackendMonitorResponse>(
      API_ENDPOINTS.WAITING_ROOM.MONITOR(queueId),
    );

    return mapMonitor(response);
  },
};
