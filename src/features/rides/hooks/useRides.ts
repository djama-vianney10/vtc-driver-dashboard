// src/features/rides/hooks/useRides.ts

import { useState, useEffect, useCallback } from 'react';
import { Ride, RideStatus, RideFilters } from '@/types';
import { generateMockRides } from '@/services/mock/rides.mock';

/**
 * Hook personnalisé pour la gestion des courses
 */

export function useRides() {
  const [rides, setRides] = useState<Ride[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<RideFilters>({});

  // Chargement initial des courses
  useEffect(() => {
    loadRides();
  }, []);

  const loadRides = async () => {
    try {
      setLoading(true);
      // Simulation d'un appel API
      await new Promise(resolve => setTimeout(resolve, 500));
      const mockRides = generateMockRides(50);
      setRides(mockRides);
      setError(null);
    } catch (err) {
      setError('Erreur lors du chargement des courses');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Filtrer les courses
  const getFilteredRides = useCallback(() => {
    let filtered = [...rides];

    if (filters.status && filters.status.length > 0) {
      filtered = filtered.filter(r => filters.status!.includes(r.status));
    }

    if (filters.dateRange) {
      filtered = filtered.filter(r => {
        const rideDate = r.requestedAt;
        return rideDate >= filters.dateRange!.start && rideDate <= filters.dateRange!.end;
      });
    }

    if (filters.minPrice !== undefined) {
      filtered = filtered.filter(r => r.price >= filters.minPrice!);
    }

    if (filters.maxPrice !== undefined) {
      filtered = filtered.filter(r => r.price <= filters.maxPrice!);
    }

    if (filters.type && filters.type.length > 0) {
      filtered = filtered.filter(r => filters.type!.includes(r.type));
    }

    return filtered;
  }, [rides, filters]);

  // Obtenir une course par ID
  const getRideById = useCallback((id: string): Ride | undefined => {
    return rides.find(r => r.id === id);
  }, [rides]);

  // Obtenir les courses actives (en cours ou acceptées)
  const getActiveRides = useCallback((): Ride[] => {
    return rides.filter(r => r.status === 'in_progress' || r.status === 'accepted');
  }, [rides]);

  // Obtenir les courses complétées
  const getCompletedRides = useCallback((): Ride[] => {
    return rides.filter(r => r.status === 'completed');
  }, [rides]);

  // Obtenir les statistiques
  const getStats = useCallback(() => {
    const completed = rides.filter(r => r.status === 'completed');
    const cancelled = rides.filter(r => r.status === 'cancelled');
    
    const totalEarnings = completed.reduce((sum, r) => sum + r.price, 0);
    const averageRating = completed.reduce((sum, r) => sum + (r.rating || 0), 0) / completed.length;
    const averageDistance = completed.reduce((sum, r) => sum + r.distance, 0) / completed.length;
    const averageDuration = completed.reduce((sum, r) => sum + r.duration, 0) / completed.length;

    return {
      total: rides.length,
      completed: completed.length,
      cancelled: cancelled.length,
      totalEarnings,
      averageRating: isNaN(averageRating) ? 0 : averageRating,
      averageDistance: isNaN(averageDistance) ? 0 : averageDistance,
      averageDuration: isNaN(averageDuration) ? 0 : averageDuration,
    };
  }, [rides]);

  // Mettre à jour le statut d'une course
  const updateRideStatus = useCallback(async (rideId: string, status: RideStatus) => {
    try {
      // Simulation d'un appel API
      await new Promise(resolve => setTimeout(resolve, 300));
      
      setRides(prev => prev.map(r => {
        if (r.id === rideId) {
          const updates: Partial<Ride> = { status };
          
          if (status === 'accepted') {
            updates.acceptedAt = new Date();
          } else if (status === 'in_progress') {
            updates.startedAt = new Date();
          } else if (status === 'completed') {
            updates.completedAt = new Date();
          } else if (status === 'cancelled') {
            updates.cancelledAt = new Date();
          }
          
          return { ...r, ...updates };
        }
        return r;
      }));
      
      return { success: true };
    } catch (err) {
      console.error('Erreur lors de la mise à jour du statut:', err);
      return { success: false, error: 'Erreur de mise à jour' };
    }
  }, []);

  // Obtenir les courses d'aujourd'hui
  const getTodayRides = useCallback((): Ride[] => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return rides.filter(r => r.requestedAt >= today);
  }, [rides]);

  return {
    rides: getFilteredRides(),
    loading,
    error,
    filters,
    setFilters,
    loadRides,
    getRideById,
    getActiveRides,
    getCompletedRides,
    getStats,
    updateRideStatus,
    getTodayRides,
  };
}