// Common Types untuk Project

// API Response wrapper
export interface ApiResponse<T> {
  data: T;
  message?: string;
  status: number;
}

// API Error
export interface ApiError {
  message: string;
  statusCode?: number;
  details?: unknown;
}

// Result pattern untuk error handling
export type Result<T> =
  | { success: true; data: T }
  | { success: false; error: ApiError };

// Async State untuk hooks
export interface AsyncState<T> {
  data: T | null;
  isLoading: boolean;
  error: string | null;
}

// Pagination
export interface PaginationParams {
  page: number;
  limit: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
