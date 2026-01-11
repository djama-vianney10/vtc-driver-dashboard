// src/features/earnings/hooks/useEarnings.ts

import { useState, useEffect, useCallback } from 'react';
import { Earning, EarningSummary, PaymentStatus } from '@/types';
import { 
  generateMockEarnings, 
  calculateEarningsSummary,
  generateEarningsChartData 
} from '@/services/mock/earnings.mock';

/**
 * Hook personnalisé pour la gestion des recettes
 */

export function useEarnings() {
  const [earnings, setEarnings] = useState<Earning[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadEarnings();
  }, []);

  const loadEarnings = async () => {
    try {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 500));
      const mockEarnings = generateMockEarnings(30);
      setEarnings(mockEarnings);
      setError(null);
    } catch (err) {
      setError('Erreur lors du chargement des recettes');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getSummary = useCallback((period: 'day' | 'week' | 'month' | 'year'): EarningSummary => {
    return calculateEarningsSummary(earnings, period);
  }, [earnings]);

  const getChartData = useCallback((days: number = 7) => {
    return generateEarningsChartData(earnings, days);
  }, [earnings]);

  const getByStatus = useCallback((status: PaymentStatus): Earning[] => {
    return earnings.filter(e => e.status === status);
  }, [earnings]);

  const getPending = useCallback((): Earning[] => {
    return getByStatus('pending');
  }, [getByStatus]);

  const getPaid = useCallback((): Earning[] => {
    return getByStatus('paid');
  }, [getByStatus]);

  const getOverdue = useCallback((): Earning[] => {
    return getByStatus('overdue');
  }, [getByStatus]);

  const processPayment = useCallback(async (earningId: string, method: 'wave' | 'bank_transfer') => {
    try {
      // Simulation d'un appel API Wave ou autre
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setEarnings(prev => prev.map(e => 
        e.id === earningId 
          ? { ...e, status: 'paid' as PaymentStatus, paidAt: new Date(), method }
          : e
      ));
      
      return { 
        success: true, 
        transactionId: `TXN_${Date.now()}`,
        message: 'Paiement traité avec succès'
      };
    } catch (err) {
      console.error('Erreur lors du paiement:', err);
      return { 
        success: false, 
        error: 'Échec du traitement du paiement' 
      };
    }
  }, []);

  const processBulkPayment = useCallback(async (earningIds: string[], method: 'wave' | 'bank_transfer') => {
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setEarnings(prev => prev.map(e => 
        earningIds.includes(e.id)
          ? { ...e, status: 'paid' as PaymentStatus, paidAt: new Date(), method }
          : e
      ));
      
      const totalAmount = earnings
        .filter(e => earningIds.includes(e.id))
        .reduce((sum, e) => sum + e.netAmount, 0);
      
      return { 
        success: true, 
        transactionId: `BULK_${Date.now()}`,
        totalAmount,
        count: earningIds.length,
        message: `${earningIds.length} paiements traités avec succès`
      };
    } catch (err) {
      console.error('Erreur lors du paiement groupé:', err);
      return { 
        success: false, 
        error: 'Échec du traitement des paiements' 
      };
    }
  }, [earnings]);

  const getTotalsByPeriod = useCallback(() => {
    return {
      day: getSummary('day'),
      week: getSummary('week'),
      month: getSummary('month'),
      year: getSummary('year'),
    };
  }, [getSummary]);

  const getRecentEarnings = useCallback((count: number = 10): Earning[] => {
    return earnings.slice(0, count);
  }, [earnings]);

  return {
    earnings,
    loading,
    error,
    loadEarnings,
    getSummary,
    getChartData,
    getByStatus,
    getPending,
    getPaid,
    getOverdue,
    processPayment,
    processBulkPayment,
    getTotalsByPeriod,
    getRecentEarnings,
  };
}