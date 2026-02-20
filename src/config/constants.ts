/**
 * Application constants
 */

export const API_ENDPOINTS = {
  // Health checks
  HEALTH_LIVE: "/health/live",
  HEALTH_READY: "/health/ready",

  // Reception (Check-in)
  RECEPTION: {
    REGISTER: "/api/reception/register",
    CHECKIN: "/api/waiting-room/check-in",
  },

  // Cashier (Payment)
  CASHIER: {
    CALL_NEXT: "/api/cashier/call-next",
    VALIDATE_PAYMENT: "/api/cashier/validate-payment",
    MARK_PAYMENT_PENDING: "/api/cashier/mark-payment-pending",
    MARK_ABSENT: "/api/cashier/mark-absent",
    CANCEL_PAYMENT: "/api/cashier/cancel-payment",
  },

  // Medical (Consultation)
  MEDICAL: {
    CALL_NEXT: "/api/medical/call-next",
    CALL_PATIENT: "/api/waiting-room/call-patient",
    COMPLETE_ATTENTION: "/api/waiting-room/complete-attention",
    MARK_ABSENT: "/api/medical/mark-absent",
    ACTIVATE_ROOM: "/api/medical/consulting-room/activate",
    DEACTIVATE_ROOM: "/api/medical/consulting-room/deactivate",
  },

  // Waiting Room Queries (Read)
  WAITING_ROOM: {
    MONITOR: (queueId: string) => `/api/v1/waiting-room/${queueId}/monitor`,
    QUEUE_STATE: (queueId: string) =>
      `/api/v1/waiting-room/${queueId}/queue-state`,
    NEXT_TURN: (queueId: string) => `/api/v1/waiting-room/${queueId}/next-turn`,
    RECENT_HISTORY: (queueId: string, limit = 20) =>
      `/api/v1/waiting-room/${queueId}/recent-history?limit=${limit}`,
    REBUILD: (queueId: string) => `/api/v1/waiting-room/${queueId}/rebuild`,
  },
} as const;

export const PRIORITY_LEVELS = ["High", "Medium", "Low"] as const;
export type PriorityLevel = (typeof PRIORITY_LEVELS)[number];

export const CONSULTATION_TYPES = ["General", "Dental", "Surgery"] as const;
export type ConsultationType = (typeof CONSULTATION_TYPES)[number];

export const PATIENT_STATUS = {
  WAITING: "waiting",
  CALLING: "calling",
  ATTENDING: "attending",
  PAYMENT_PENDING: "payment_pending",
  PAYMENT_VALIDATED: "payment_validated",
  COMPLETED: "completed",
  ABSENT: "absent",
  CANCELLED: "cancelled",
} as const;

export type PatientStatus =
  (typeof PATIENT_STATUS)[keyof typeof PATIENT_STATUS];

export const QUEUE_CAPACITY = {
  MIN: 1,
  MAX: 100,
  DEFAULT: 50,
} as const;

// UI Configuration
export const UI_CONSTANTS = {
  POLLING_INTERVAL_MS: 5000, // 5 seconds
  API_TIMEOUT_MS: 30000, // 30 seconds
  TOAST_DURATION_MS: 5000,
  RETRY_ATTEMPTS: 3,
  RETRY_DELAY_MS: 1000,
} as const;

// Error messages
export const ERROR_MESSAGES = {
  NETWORK: "Network error. Please check your connection.",
  TIMEOUT: "Request timeout. Please try again.",
  UNAUTHORIZED: "Please login again.",
  FORBIDDEN: "You don't have permission to perform this action.",
  NOT_FOUND: "Resource not found.",
  CONFLICT: "Conflict detected. The data may have changed. Please refresh.",
  VALIDATION: "Invalid input. Please check your data.",
  SERVER_ERROR: "Server error. Please try again later.",
  UNKNOWN: "An unexpected error occurred.",
} as const;

// Success messages
export const SUCCESS_MESSAGES = {
  PATIENT_REGISTERED: "Patient registered successfully",
  PATIENT_CALLED: "Patient called successfully",
  PAYMENT_VALIDATED: "Payment validated successfully",
  PAYMENT_MARKED_PENDING: "Payment marked as pending",
  PATIENT_MARKED_ABSENT: "Patient marked as absent",
  ROOM_ACTIVATED: "Consulting room activated",
  ROOM_DEACTIVATED: "Consulting room deactivated",
  ATTENTION_COMPLETED: "Consultation completed",
} as const;
