/**
 * Centralized error handling
 */

import { AxiosError } from "axios";
import { AppError, ErrorInfo, ErrorType } from "@/types/errors";
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from "@/config/constants";

/**
 * Convert error to user-friendly error info
 */
export function handleError(error: unknown): ErrorInfo {
  const now = new Date();

  if (error instanceof AppError) {
    return {
      type: mapErrorTypeToEnum(error.code),
      message: error.message,
      userMessage: getErrorMessage(error.code),
      statusCode: error.statusCode,
      details: error.details,
      isRetryable: isRetryableError(error.code),
      timestamp: now,
    };
  }

  if (error instanceof AxiosError) {
    const statusCode = error.response?.status || 0;
    return {
      type: mapStatusCodeToErrorType(statusCode),
      message: error.message,
      userMessage: getErrorMessageForStatus(statusCode),
      statusCode,
      isRetryable: isRetryableStatus(statusCode),
      timestamp: now,
    };
  }

  if (error instanceof Error) {
    return {
      type: "unknown",
      message: error.message,
      userMessage: ERROR_MESSAGES.UNKNOWN,
      isRetryable: false,
      timestamp: now,
    };
  }

  return {
    type: "unknown",
    message: "Unknown error",
    userMessage: ERROR_MESSAGES.UNKNOWN,
    isRetryable: false,
    timestamp: now,
  };
}

/**
 * Map error code to error type enum
 */
function mapErrorTypeToEnum(code: string): ErrorType {
  const codeUpper = code.toUpperCase();

  if (codeUpper.includes("VALIDATION")) return "validation";
  if (codeUpper.includes("NETWORK")) return "network";
  if (codeUpper.includes("AUTH")) {
    if (codeUpper.includes("AUTHZ")) return "authz";
    return "auth";
  }
  if (codeUpper.includes("NOT_FOUND")) return "not_found";
  if (codeUpper.includes("CONFLICT")) return "conflict";
  if (codeUpper.includes("TIMEOUT")) return "timeout";
  if (codeUpper.includes("SERVER")) return "server";

  return "unknown";
}

/**
 * Map HTTP status code to error type
 */
function mapStatusCodeToErrorType(status: number): ErrorType {
  if (status === 0) return "network";
  if (status === 400) return "validation";
  if (status === 401) return "auth";
  if (status === 403) return "authz";
  if (status === 404) return "not_found";
  if (status === 409) return "conflict";
  if (status >= 500) return "server";
  return "unknown";
}

/**
 * Get user-friendly error message
 */
function getErrorMessage(code: string): string {
  const codeUpper = code.toUpperCase();

  if (codeUpper.includes("VALIDATION")) return ERROR_MESSAGES.VALIDATION;
  if (codeUpper.includes("NETWORK")) return ERROR_MESSAGES.NETWORK;
  if (codeUpper.includes("AUTH_ERROR")) return ERROR_MESSAGES.UNAUTHORIZED;
  if (codeUpper.includes("AUTHZ_ERROR")) return ERROR_MESSAGES.FORBIDDEN;
  if (codeUpper.includes("NOT_FOUND")) return ERROR_MESSAGES.NOT_FOUND;
  if (codeUpper.includes("CONFLICT")) return ERROR_MESSAGES.CONFLICT;
  if (codeUpper.includes("TIMEOUT")) return ERROR_MESSAGES.TIMEOUT;
  if (codeUpper.includes("SERVER")) return ERROR_MESSAGES.SERVER_ERROR;

  return ERROR_MESSAGES.UNKNOWN;
}

/**
 * Get user-friendly error message for HTTP status
 */
function getErrorMessageForStatus(status: number): string {
  switch (status) {
    case 0:
      return ERROR_MESSAGES.NETWORK;
    case 400:
      return ERROR_MESSAGES.VALIDATION;
    case 401:
      return ERROR_MESSAGES.UNAUTHORIZED;
    case 403:
      return ERROR_MESSAGES.FORBIDDEN;
    case 404:
      return ERROR_MESSAGES.NOT_FOUND;
    case 409:
      return ERROR_MESSAGES.CONFLICT;
    case 408:
    case 504:
      return ERROR_MESSAGES.TIMEOUT;
    case 500:
    case 502:
    case 503:
      return ERROR_MESSAGES.SERVER_ERROR;
    default:
      return ERROR_MESSAGES.UNKNOWN;
  }
}

/**
 * Check if error is retryable
 */
function isRetryableError(code: string): boolean {
  const codeUpper = code.toUpperCase();

  const nonRetryableCodes = [
    "AUTH_ERROR",
    "AUTHZ_ERROR",
    "VALIDATION_ERROR",
    "NOT_FOUND",
  ];

  return !nonRetryableCodes.some((code) => codeUpper.includes(code));
}

/**
 * Check if status code indicates a retryable error
 */
function isRetryableStatus(status: number): boolean {
  // Don't retry client errors (except timeout)
  if (status >= 400 && status < 500) {
    return false;
  }

  // Retry server errors and network errors
  return status === 0 || status >= 500;
}

/**
 * Check if error requires re-authentication
 */
export function requiresReauth(error: ErrorInfo): boolean {
  return error.type === "auth";
}

/**
 * Get success message by key
 */
export function getSuccessMessage(key: keyof typeof SUCCESS_MESSAGES): string {
  return SUCCESS_MESSAGES[key];
}
