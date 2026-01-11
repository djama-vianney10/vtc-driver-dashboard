// src/types/earning.ts

/**
 * Types relatifs aux recettes et paiements
 */

export type PaymentStatus = 'paid' | 'pending' | 'overdue' | 'failed';

export type PaymentMethod = 'wave' | 'bank_transfer' | 'cash' | 'mobile';

export interface Earning {
  id: string;
  driverId: string;
  rideId: string;
  amount: number;
  commission: number; // Commission plateforme
  netAmount: number; // Montant net après commission
  tips?: number;
  status: PaymentStatus;
  method: PaymentMethod;
  createdAt: Date;
  paidAt?: Date;
  dueDate: Date;
}

export interface EarningSummary {
  period: 'day' | 'week' | 'month' | 'year';
  totalGross: number; // Montant brut
  totalCommission: number;
  totalNet: number; // Montant net
  totalTips: number;
  totalPaid: number;
  totalPending: number;
  totalOverdue: number;
  ridesCount: number;
  averagePerRide: number;
}

export interface PaymentTransaction {
  id: string;
  earningId: string;
  amount: number;
  method: PaymentMethod;
  status: 'success' | 'pending' | 'failed';
  transactionId?: string; // ID Wave ou autre
  createdAt: Date;
  completedAt?: Date;
  errorMessage?: string;
}

export interface WavePaymentRequest {
  amount: number;
  currency: string;
  earningIds: string[];
  phoneNumber: string;
}

export interface WavePaymentResponse {
  success: boolean;
  transactionId: string;
  status: 'pending' | 'success' | 'failed';
  message?: string;
}

export interface EarningsChartData {
  date: string;
  gross: number;
  net: number;
  tips: number;
  rides: number;
}