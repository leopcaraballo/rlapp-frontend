/**
 * Centralized API Client using Axios
 * Handles authentication, error handling, logging, and request/response interceptors
 */

import axios, {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  AxiosError,
} from "axios";
import { v4 as uuidv4 } from "uuid";
import { env } from "@/config/env";
import {
  ApiError,
  NetworkError,
  TimeoutError,
  AuthenticationError,
  AuthorizationError,
  AppError,
} from "@/types/errors";

/**
 * Default request configuration
 */
const DEFAULT_CONFIG: AxiosRequestConfig = {
  baseURL: env.apiUrl,
  timeout: env.apiTimeout,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
  withCredentials: false,
};

class ApiClientClass {
  private instance: AxiosInstance;

  constructor() {
    this.instance = axios.create(DEFAULT_CONFIG);
    this.setupInterceptors();
  }

  /**
   * Setup request/response interceptors
   */
  private setupInterceptors(): void {
    // Request interceptor - add correlation ID and auth
    this.instance.interceptors.request.use(
      (config) => {
        // Inject CorrelationId
        const correlationId =
          (config.headers["X-Correlation-Id"] as string) || uuidv4();
        config.headers["X-Correlation-Id"] = correlationId;

        // Add authorization token if available
        const token = this.getAuthToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }

        // Log request in development
        if (env.isDevelopment) {
          console.debug(`[API] ${config.method?.toUpperCase()} ${config.url}`, {
            correlationId,
            data: config.data,
          });
        }

        return config;
      },
      (error) => {
        return Promise.reject(error);
      },
    );

    // Response interceptor - handle errors
    this.instance.interceptors.response.use(
      (response) => {
        if (env.isDevelopment) {
          console.debug(`[API] Response: ${response.status}`, {
            correlationId: response.headers["x-correlation-id"],
            data: response.data,
          });
        }
        return response;
      },
      (error: AxiosError) => {
        const appError = this.handleError(error);
        return Promise.reject(appError);
      },
    );
  }

  /**
   * Handle axios error and convert to AppError
   */
  private handleError(error: AxiosError): AppError {
    if (!error.response) {
      // Network error
      if (error.code === "ECONNABORTED") {
        return new TimeoutError(`Request timeout after ${env.apiTimeout}ms`);
      }

      return new NetworkError(
        "Network error. Please check your connection.",
        error as unknown as Error,
      );
    }

    const { status, data } = error.response;
    const errorData = data as Record<string, unknown>;

    switch (status) {
      case 400:
        return new AppError(
          (errorData.message as string) || "Invalid request",
          "VALIDATION_ERROR",
          400,
          errorData.details,
        );

      case 401:
        this.clearAuthToken();
        return new AuthenticationError(
          (errorData.message as string) || "Authentication failed",
        );

      case 403:
        return new AuthorizationError(
          (errorData.message as string) || "Access denied",
        );

      case 404:
        return new AppError(
          (errorData.message as string) || "Resource not found",
          "NOT_FOUND",
          404,
        );

      case 409:
        return new AppError(
          (errorData.message as string) || "Conflict (concurrent update?)",
          "CONFLICT",
          409,
          errorData.details,
        );

      case 500:
      case 502:
      case 503:
      case 504:
        return new AppError(
          (errorData.message as string) ||
            "Server error. Please try again later.",
          `SERVER_ERROR_${status}`,
          status,
          errorData.details,
        );

      default:
        return new AppError(
          (errorData.message as string) || "Unknown error occurred",
          `ERROR_${status}`,
          status,
          errorData.details,
        );
    }
  }

  /**
   * GET request
   */
  async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.instance.get<T>(url, config);
    return response.data;
  }

  /**
   * POST request
   */
  async post<T>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig,
  ): Promise<T> {
    const response = await this.instance.post<T>(url, data, config);
    return response.data;
  }

  /**
   * PUT request
   */
  async put<T>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig,
  ): Promise<T> {
    const response = await this.instance.put<T>(url, data, config);
    return response.data;
  }

  /**
   * PATCH request
   */
  async patch<T>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig,
  ): Promise<T> {
    const response = await this.instance.patch<T>(url, data, config);
    return response.data;
  }

  /**
   * DELETE request
   */
  async delete<T = void>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.instance.delete<T>(url, config);
    return response.data;
  }

  /**
   * Auth token management
   */
  private getAuthToken(): string | null {
    if (typeof window === "undefined") return null;
    return localStorage.getItem("auth_token");
  }

  private setAuthToken(token: string): void {
    if (typeof window === "undefined") return;
    localStorage.setItem("auth_token", token);
  }

  private clearAuthToken(): void {
    if (typeof window === "undefined") return;
    localStorage.removeItem("auth_token");
  }

  /**
   * Set auth token
   */
  setToken(token: string): void {
    this.setAuthToken(token);
  }

  /**
   * Clear auth token
   */
  clearToken(): void {
    this.clearAuthToken();
  }
}

// Export singleton
export const apiClient = new ApiClientClass();
