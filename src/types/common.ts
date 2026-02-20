/**
 * Common types across the application
 */

export type AsyncState<T> =
  | { status: "idle" }
  | { status: "pending" }
  | { status: "success"; data: T }
  | { status: "error"; error: Error };

export type Result<T, E = Error> =
  | { ok: true; value: T }
  | { ok: false; error: E };

export interface PageParams {
  params: Promise<Record<string, string>>;
  searchParams?: Promise<Record<string, string | string[]>>;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
  timestamp?: string;
  correlationId?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export type Nullable<T> = T | null;
export type Optional<T> = T | undefined;

/**
 * Represent a UUID/GUID
 */
export type EntityId = string & { readonly __brand: "EntityId" };

export const createEntityId = (value: string): EntityId => {
  const uuidRegex =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  if (!uuidRegex.test(value)) {
    throw new Error(`Invalid UUID format: ${value}`);
  }
  return value as EntityId;
};
