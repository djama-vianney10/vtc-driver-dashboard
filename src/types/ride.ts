// src/types/ride.ts

import { Location } from './index';

/**
 * Types relatifs aux courses VTC
 */

export type RideStatus = 
  | 'pending'      // En attente d'acceptation
  | 'accepted'     // Acceptée par le chauffeur
  | 'in_progress'  // En cours
  | 'completed'    // Terminée
  | 'cancelled';   // Annulée

export type RideType = 'standard' | 'comfort' | 'premium' | 'shared';

export interface Ride {
  id: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  customerPhoto?: string;
  driverId: string;
  pickupLocation: Location;
  dropoffLocation: Location;
  distance: number; // en km
  duration: number; // en minutes
  estimatedDuration: number; // en minutes
  price: number;
  type: RideType;
  status: RideStatus;
  paymentMethod: 'cash' | 'card' | 'wave' | 'mobile';
  paymentStatus: 'paid' | 'pending' | 'failed';
  requestedAt: Date;
  acceptedAt?: Date;
  startedAt?: Date;
  completedAt?: Date;
  cancelledAt?: Date;
  cancellationReason?: string;
  rating?: number;
  comment?: string;
  tips?: number;
}

export interface RideFilters {
  status?: RideStatus[];
  dateRange?: {
    start: Date;
    end: Date;
  };
  minPrice?: number;
  maxPrice?: number;
  type?: RideType[];
}

export interface RideStats {
  total: number;
  completed: number;
  cancelled: number;
  totalEarnings: number;
  averageRating: number;
  averageDistance: number;
  averageDuration: number;
}