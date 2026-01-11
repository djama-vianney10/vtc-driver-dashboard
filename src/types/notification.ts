// src/types/notification.ts

/**
 * Types relatifs aux notifications
 */

export type NotificationType = 
  | 'new_ride'
  | 'payment_received'
  | 'payment_pending'
  | 'payment_overdue'
  | 'rating_received'
  | 'system'
  | 'promotion'
  | 'warning';

export type NotificationPriority = 'low' | 'medium' | 'high' | 'urgent';

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  priority: NotificationPriority;
  title: string;
  message: string;
  data?: Record<string, any>; // Données additionnelles (rideId, earningId, etc.)
  read: boolean;
  actionUrl?: string;
  actionLabel?: string;
  createdAt: Date;
  readAt?: Date;
  expiresAt?: Date;
}

export interface NotificationPreferences {
  newRide: boolean;
  paymentUpdates: boolean;
  ratings: boolean;
  promotions: boolean;
  systemUpdates: boolean;
  pushEnabled: boolean;
  emailEnabled: boolean;
  smsEnabled: boolean;
}

export interface NotificationStats {
  total: number;
  unread: number;
  byType: Record<NotificationType, number>;
  byPriority: Record<NotificationPriority, number>;
}