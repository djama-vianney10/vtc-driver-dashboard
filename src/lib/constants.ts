// src/lib/constants.ts

/**
 * Constantes de l'application
 */

export const APP_NAME = 'VTC Driver Dashboard';
export const APP_VERSION = '1.0.0';

export const ROUTES = {
  HOME: '/',
  DASHBOARD: '/dashboard/overview',
  RIDES: '/dashboard/rides',
  EARNINGS: '/dashboard/earnings',
  NOTIFICATIONS: '/dashboard/notifications',
  CHAT: '/dashboard/chat',
  AI_INSIGHTS: '/dashboard/ai-insights',
  PROFILE: '/dashboard/profile',
  SETTINGS: '/dashboard/settings',
  LOGIN: '/login',
} as const;

export const RIDE_STATUS_LABELS = {
  pending: 'En attente',
  accepted: 'Acceptée',
  in_progress: 'En cours',
  completed: 'Terminée',
  cancelled: 'Annulée',
} as const;

export const PAYMENT_STATUS_LABELS = {
  paid: 'Payé',
  pending: 'En attente',
  overdue: 'En retard',
  failed: 'Échoué',
} as const;

export const NOTIFICATION_TYPE_LABELS = {
  new_ride: 'Nouvelle course',
  payment_received: 'Paiement reçu',
  payment_pending: 'Paiement en attente',
  payment_overdue: 'Paiement en retard',
  rating_received: 'Nouvelle note',
  system: 'Système',
  promotion: 'Promotion',
  warning: 'Avertissement',
} as const;

export const COLORS = {
  primary: '#3b82f6',
  success: '#10b981',
  warning: '#f59e0b',
  danger: '#ef4444',
  info: '#06b6d4',
  gray: '#6b7280',
} as const;

export const CHART_COLORS = [
  '#3b82f6', // blue
  '#10b981', // green
  '#f59e0b', // yellow
  '#ef4444', // red
  '#8b5cf6', // purple
  '#06b6d4', // cyan
] as const;

export const COMMISSION_RATE = 0.15; // 15% de commission plateforme

export const WAVE_CONFIG = {
  apiUrl: 'https://api.wave.com/v1',
  currency: 'XOF',
  country: 'SN',
} as const;

export const SOCKET_EVENTS = {
  CONNECT: 'connect',
  DISCONNECT: 'disconnect',
  NEW_RIDE: 'new_ride',
  RIDE_UPDATE: 'ride_update',
  MESSAGE: 'message',
  TYPING: 'typing',
  NOTIFICATION: 'notification',
} as const;

export const DEFAULT_PAGINATION = {
  page: 1,
  limit: 20,
} as const;

export const TIME_RANGES = [
  { value: 'day', label: 'Aujourd\'hui' },
  { value: 'week', label: 'Cette semaine' },
  { value: 'month', label: 'Ce mois' },
  { value: 'year', label: 'Cette année' },
] as const;