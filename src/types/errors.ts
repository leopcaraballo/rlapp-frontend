/**
 * Error types and handling
 */

export class AppError extends Error {
  constructor(
    message: string,
    public readonly code: string,
    public readonly statusCode: number = 500,
    public readonly details?: unknown,
  ) {
    super(message);
    this.name = "AppError";
  }
}

export class ValidationError extends AppError {
  constructor(
    message: string,
    public readonly fieldErrors?: Record<string, string[]>,
  ) {
    super(message, "VALIDATION_ERROR", 400, fieldErrors);
    this.name = "ValidationError";
  }
}

export class NetworkError extends AppError {
  constructor(
    message: string,
    public readonly originalError?: Error,
  ) {
    super(message, "NETWORK_ERROR", 0, originalError);
    this.name = "NetworkError";
  }
}

export class ApiError extends AppError {
  constructor(
    message: string,
    statusCode: number,
    public readonly endpoint: string,
    public readonly method: string,
    details?: unknown,
  ) {
    super(message, `API_ERROR_${statusCode}`, statusCode, details);
    this.name = "ApiError";
  }
}

export class AuthenticationError extends AppError {
  constructor(message: string = "Authentication failed") {
    super(message, "AUTH_ERROR", 401);
    this.name = "AuthenticationError";
  }
}

export class AuthorizationError extends AppError {
  constructor(message: string = "Access denied") {
    super(message, "AUTHZ_ERROR", 403);
    this.name = "AuthorizationError";
  }
}

export class NotFoundError extends AppError {
  constructor(message: string = "Resource not found") {
    super(message, "NOT_FOUND", 404);
    this.name = "NotFoundError";
  }
}

export class ConflictError extends AppError {
  constructor(message: string = "Resource conflict") {
    super(message, "CONFLICT", 409);
    this.name = "ConflictError";
  }
}

export class TimeoutError extends AppError {
  constructor(message: string = "Request timeout") {
    super(message, "TIMEOUT", 0);
    this.name = "TimeoutError";
  }
}

export type ErrorType =
  | "validation"
  | "network"
  | "auth"
  | "authz"
  | "not_found"
  | "conflict"
  | "timeout"
  | "server"
  | "unknown";

export interface ErrorInfo {
  type: ErrorType;
  message: string;
  userMessage: string;
  statusCode?: number;
  details?: unknown;
  isRetryable: boolean;
  timestamp: Date;
}
