/**
 * Zod validation schemas for all DTOs
 */

import { z } from "zod";
import {
  PRIORITY_LEVELS,
  CONSULTATION_TYPES,
  QUEUE_CAPACITY,
} from "@/config/constants";

/**
 * ============================================================================
 * COMMON SCHEMAS
 * ============================================================================
 */

export const QueueIdSchema = z
  .string()
  .min(1, "Queue ID is required")
  .describe("Unique queue identifier");

export const PatientIdSchema = z
  .string()
  .min(1, "Patient ID is required")
  .describe("Unique patient identifier");

export const ActorSchema = z
  .string()
  .min(1, "Actor is required")
  .describe("User performing the action");

/**
 * ============================================================================
 * RECEPTION / CHECK-IN SCHEMAS
 * ============================================================================
 */

export const CheckInPatientSchema = z.object({
  queueId: QueueIdSchema,
  patientId: PatientIdSchema,
  patientName: z
    .string()
    .min(2, "Patient name must be at least 2 characters")
    .max(100, "Patient name must not exceed 100 characters"),
  priority: z.enum(PRIORITY_LEVELS).describe("Priority level"),
  consultationType: z.enum(CONSULTATION_TYPES).describe("Type of consultation"),
  age: z
    .number()
    .int()
    .min(0, "Age must be non-negative")
    .max(150, "Age must be realistic")
    .optional(),
  isPregnant: z.boolean().optional(),
  notes: z.string().max(500).optional(),
  actor: ActorSchema,
});

export type CheckInPatientInput = z.infer<typeof CheckInPatientSchema>;

/**
 * ============================================================================
 * CASHIER SCHEMAS
 * ============================================================================
 */

export const CallNextCashierSchema = z.object({
  queueId: QueueIdSchema,
  actor: ActorSchema,
  cashierDeskId: z.string().optional(),
});

export type CallNextCashierInput = z.infer<typeof CallNextCashierSchema>;

export const ValidatePaymentSchema = z.object({
  queueId: QueueIdSchema,
  patientId: PatientIdSchema,
  actor: ActorSchema,
  paymentReference: z.string().optional(),
});

export type ValidatePaymentInput = z.infer<typeof ValidatePaymentSchema>;

export const MarkPaymentPendingSchema = z.object({
  queueId: QueueIdSchema,
  patientId: PatientIdSchema,
  actor: ActorSchema,
  reason: z.string().optional(),
});

export type MarkPaymentPendingInput = z.infer<typeof MarkPaymentPendingSchema>;

export const MarkAbsentCashierSchema = z.object({
  queueId: QueueIdSchema,
  patientId: PatientIdSchema,
  actor: ActorSchema,
});

export type MarkAbsentCashierInput = z.infer<typeof MarkAbsentCashierSchema>;

export const CancelByPaymentSchema = z.object({
  queueId: QueueIdSchema,
  patientId: PatientIdSchema,
  actor: ActorSchema,
  reason: z.string().optional(),
});

export type CancelByPaymentInput = z.infer<typeof CancelByPaymentSchema>;

/**
 * ============================================================================
 * MEDICAL SCHEMAS
 * ============================================================================
 */

export const ClaimNextPatientSchema = z.object({
  queueId: QueueIdSchema,
  actor: ActorSchema,
  stationId: z.string().optional(),
});

export type ClaimNextPatientInput = z.infer<typeof ClaimNextPatientSchema>;

export const CallPatientSchema = z.object({
  queueId: QueueIdSchema,
  patientId: PatientIdSchema,
  actor: ActorSchema,
  stationId: z.string().optional(),
});

export type CallPatientInput = z.infer<typeof CallPatientSchema>;

export const CompleteAttentionSchema = z.object({
  queueId: QueueIdSchema,
  patientId: PatientIdSchema,
  actor: ActorSchema,
  diagnosis: z.string().max(1000).optional(),
  notes: z.string().max(1000).optional(),
});

export type CompleteAttentionInput = z.infer<typeof CompleteAttentionSchema>;

export const MarkAbsentConsultationSchema = z.object({
  queueId: QueueIdSchema,
  patientId: PatientIdSchema,
  actor: ActorSchema,
});

export type MarkAbsentConsultationInput = z.infer<
  typeof MarkAbsentConsultationSchema
>;

export const ActivateConsultingRoomSchema = z.object({
  queueId: QueueIdSchema,
  consultingRoomId: z.string().min(1, "Consulting room ID is required"),
  actor: ActorSchema,
});

export type ActivateConsultingRoomInput = z.infer<
  typeof ActivateConsultingRoomSchema
>;

export const DeactivateConsultingRoomSchema = z.object({
  queueId: QueueIdSchema,
  consultingRoomId: z.string().min(1, "Consulting room ID is required"),
  actor: ActorSchema,
});

export type DeactivateConsultingRoomInput = z.infer<
  typeof DeactivateConsultingRoomSchema
>;

/**
 * Safe validation helper
 */
export function safeValidate<T>(
  schema: z.ZodSchema<T>,
  data: unknown,
):
  | { success: true; data: T }
  | { success: false; errors: Record<string, string> } {
  const result = schema.safeParse(data);

  if (result.success) {
    return { success: true, data: result.data };
  }

  const errors: Record<string, string> = {};
  result.error.issues.forEach((issue) => {
    const path = issue.path.join(".");
    errors[path] = issue.message;
  });

  return { success: false, errors };
}
