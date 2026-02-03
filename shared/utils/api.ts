// Simple API utility functions

import axios, { AxiosError } from 'axios';
import { Result } from '@/shared/types';

// Base API instance
export const api = axios.create({
  baseURL: '',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Response interceptor untuk logging
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('[API Error]', error.config?.url, error.message);
    return Promise.reject(error);
  }
);

// Helper untuk handle error
export function handleApiError(error: unknown): { success: false; error: { message: string; statusCode?: number; details: unknown } } {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError;
    return {
      success: false,
      error: {
        message: axiosError.message || 'An error occurred',
        statusCode: axiosError.response?.status,
        details: error,
      },
    };
  }

  return {
    success: false,
    error: {
      message: error instanceof Error ? error.message : 'An unexpected error occurred',
      details: error,
    },
  };
}

// Generic GET request
export async function get<T>(url: string): Promise<Result<T>> {
  try {
    const response = await api.get<T>(url);
    return { success: true, data: response.data };
  } catch (error) {
    return handleApiError(error);
  }
}

// Generic POST request
export async function post<T>(url: string, data?: unknown): Promise<Result<T>> {
  try {
    const response = await api.post<T>(url, data);
    return { success: true, data: response.data };
  } catch (error) {
    return handleApiError(error);
  }
}
