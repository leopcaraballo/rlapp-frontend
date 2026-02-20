/**
 * API Request/Response types
 * DTOs and contracts from backend
 */

import { PriorityLevel, ConsultationType } from "@/config/constants";

/**
 * ============================================================================
 * RECEPTION / CHECK-IN
 * ============================================================================
 */

export interface CheckInPatientRequest {
  queueId: string;
  patientId: string;
  patientName: string;
  priority: PriorityLevel;
  consultationType: ConsultationType;
  age?: number;
  isPregnant?: boolean;
  notes?: string;
  actor: string;
}

export interface CheckInPatientResponse {
  success: boolean;
  message: string;
  correlationId: string;
  eventCount: number;
}

/**
 * ============================================================================
 * CASHIER / PAYMENT
 * ============================================================================
 */

export interface CallNextCashierRequest {
  queueId: string;
  actor: string;
  cashierDeskId?: string;
}

export interface CallNextCashierResponse {
  success: boolean;
  message: string;
  correlationId: string;
  eventCount: number;
  patientId: string;
}

export interface ValidatePaymentRequest {
  queueId: string;
  patientId: string;
  actor: string;
  paymentReference?: string;
}

export interface ValidatePaymentResponse {
  success: boolean;
  message: string;
  correlationId: string;
  eventCount: number;
  patientId: string;
}

export interface MarkPaymentPendingRequest {
  queueId: string;
  patientId: string;
  actor: string;
  reason?: string;
}

export interface MarkPaymentPendingResponse {
  success: boolean;
  message: string;
  correlationId: string;
  eventCount: number;
  patientId: string;
}

export interface MarkAbsentAtCashierRequest {
  queueId: string;
  patientId: string;
  actor: string;
}

export interface MarkAbsentAtCashierResponse {
  success: boolean;
  message: string;
  correlationId: string;
  eventCount: number;
  patientId: string;
}

export interface CancelByPaymentRequest {
  queueId: string;
  patientId: string;
  actor: string;
  reason?: string;
}

export interface CancelByPaymentResponse {
  success: boolean;
  message: string;
  correlationId: string;
  eventCount: number;
  patientId: string;
}

/**
 * ============================================================================
 * MEDICAL / CONSULTATION
 * ============================================================================
 */

export interface ClaimNextPatientRequest {
  queueId: string;
  actor: string;
  stationId?: string;
}

export interface ClaimNextPatientResponse {
  success: boolean;
  message: string;
  correlationId: string;
  eventCount: number;
  patientId: string;
}

export interface CallPatientRequest {
  queueId: string;
  patientId: string;
  actor: string;
  stationId?: string;
}

export interface CallPatientResponse {
  success: boolean;
  message: string;
  correlationId: string;
  eventCount: number;
}

export interface CompleteAttentionRequest {
  queueId: string;
  patientId: string;
  actor: string;
  diagnosis?: string;
  notes?: string;
}

export interface CompleteAttentionResponse {
  success: boolean;
  message: string;
  correlationId: string;
  eventCount: number;
}

export interface MarkAbsentAtConsultationRequest {
  queueId: string;
  patientId: string;
  actor: string;
}

export interface MarkAbsentAtConsultationResponse {
  success: boolean;
  message: string;
  correlationId: string;
  eventCount: number;
}

export interface ActivateConsultingRoomRequest {
  queueId: string;
  consultingRoomId: string;
  actor: string;
}

export interface ActivateConsultingRoomResponse {
  success: boolean;
  message: string;
  correlationId: string;
  eventCount: number;
  consultingRoomId: string;
}

export interface DeactivateConsultingRoomRequest {
  queueId: string;
  consultingRoomId: string;
  actor: string;
}

export interface DeactivateConsultingRoomResponse {
  success: boolean;
  message: string;
  correlationId: string;
  eventCount: number;
  consultingRoomId: string;
}

/**
 * ============================================================================
 * WAITING ROOM QUERIES (Read Models)
 * ============================================================================
 */

export interface PatientInQueueView {
  patientId: string;
  patientName: string;
  priority: PriorityLevel;
  consultationType: ConsultationType;
  status: string;
  position: number;
  estimatedWaitTime?: number; // minutes
  age?: number;
  isPregnant?: boolean;
  notes?: string;
}

export interface WaitingRoomMonitorView {
  queueId: string;
  totalPatients: number;
  patientsByPriority: {
    high: number;
    medium: number;
    low: number;
  };
  capacity: number;
  occupancyRate: number;
  averageWaitTime: number; // minutes
  maxWaitTime: number; // minutes
  completedToday: number;
}

export interface QueueStateView {
  queueId: string;
  capacity: number;
  currentSize: number;
  patients: PatientInQueueView[];
  lastUpdated: string;
  isOperating: boolean;
}

export interface NextTurnView {
  patientId?: string;
  patientName?: string;
  position?: number;
  status: string;
  estimatedWaitTime?: number;
}

export interface RecentAttentionRecordView {
  patientId: string;
  patientName: string;
  consultationType: ConsultationType;
  startTime: string;
  endTime: string;
  duration: number; // minutes
  status: string;
  actor?: string;
}

/**
 * ============================================================================
 * ERROR RESPONSES
 * ============================================================================
 */

export interface ApiErrorResponse {
  error: string;
  message?: string;
  statusCode: number;
  details?: Record<string, unknown>;
  correlationId?: string;
  timestamp?: string;
}

export interface ValidationErrorResponse {
  error: string;
  message?: string;
  statusCode: 400;
  validationErrors: Array<{
    field: string;
    message: string;
  }>;
}
