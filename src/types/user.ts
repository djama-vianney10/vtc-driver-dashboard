// src/types/user.ts

/**
 * Types relatifs aux utilisateurs et profils chauffeurs
 */

export type DriverStatus = 'available' | 'busy' | 'offline';

export interface Driver {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  photo?: string;
  status: DriverStatus;
  rating: number;
  totalRides: number;
  totalEarnings: number;
  vehicleInfo: VehicleInfo;
  createdAt: Date;
  updatedAt: Date;
}

export interface VehicleInfo {
  brand: string;
  model: string;
  year: number;
  plate: string;
  color: string;
  type: 'standard' | 'comfort' | 'premium' | 'van';
}

export interface DriverPerformance {
  rating: number;
  acceptanceRate: number;
  completionRate: number;
  cancellationRate: number;
  averageResponseTime: number; // en secondes
}

export interface DriverStats {
  todayRides: number;
  todayEarnings: number;
  weekRides: number;
  weekEarnings: number;
  monthRides: number;
  monthEarnings: number;
  yearRides: number;
  yearEarnings: number;
}