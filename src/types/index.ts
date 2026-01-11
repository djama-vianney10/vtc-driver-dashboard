// src/types/index.ts

/**
 * Types globaux et réexportations
 */

export * from './ride';
export * from './earning';
export * from './notification';
export * from './user';
export * from './chat';
export * from './ai';

// Types communs
export type Status = 'active' | 'inactive' | 'pending';

export type TimeRange = 'day' | 'week' | 'month' | 'year';

export interface Location {
  address: string;
  lat: number;
  lng: number;
  city?: string;
}

export interface DateRange {
  start: Date;
  end: Date;
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  error?: string;
}

export interface PaginationParams {
  page: number;
  limit: number;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  totalPages: number;
}