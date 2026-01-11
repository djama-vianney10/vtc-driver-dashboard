// src/services/wave-payment.ts

import { WavePaymentRequest, WavePaymentResponse } from "@/types";
import { WAVE_CONFIG } from "@/lib/constants";
import { sleep } from "@/lib/utils";

/**
 * Service de simulation paiement Wave
 * En production, ce service ferait de vrais appels API Wave
 */

export class WavePaymentService {
  /**
   * Initier un paiement Wave
   * SIMULATION - En production, appel API réel
   */
  async initiatePayment(
    request: WavePaymentRequest
  ): Promise<WavePaymentResponse> {
    try {
      // Simulation délai réseau
      await sleep(1500);

      // Validation des données
      if (!request.phoneNumber || !request.amount || request.amount <= 0) {
        return {
          success: false,
          transactionId: "",
          status: "failed",
          message: "Données de paiement invalides",
        };
      }

      // Simulation réussite (90% de succès)
      const isSuccess = Math.random() > 0.1;

      if (isSuccess) {
        const transactionId = `WAVE_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

        return {
          success: true,
          transactionId,
          status: "success",
          message: `Paiement de ${request.amount} ${request.currency} effectué avec succès`,
        };
      } else {
        return {
          success: false,
          transactionId: "",
          status: "failed",
          message: "Échec du paiement. Solde insuffisant ou numéro invalide.",
        };
      }
    } catch (error) {
      console.error("Wave Payment Error:", error);
      return {
        success: false,
        transactionId: "",
        status: "failed",
        message: "Erreur de connexion au service Wave",
      };
    }
  }

  /**
   * Vérifier le statut d'une transaction
   */
  async checkTransactionStatus(transactionId: string): Promise<{
    status: "pending" | "success" | "failed";
    details?: any;
  }> {
    try {
      await sleep(500);

      // Simulation - En production, vérification via API Wave
      return {
        status: "success",
        details: {
          transactionId,
          timestamp: new Date().toISOString(),
          verified: true,
        },
      };
    } catch (error) {
      console.error("Transaction Status Error:", error);
      return {
        status: "failed",
      };
    }
  }

  /**
   * Paiement groupé
   */
  async processBulkPayment(
    phoneNumber: string,
    earningIds: string[],
    totalAmount: number
  ): Promise<WavePaymentResponse> {
    return this.initiatePayment({
      amount: totalAmount,
      currency: WAVE_CONFIG.currency,
      earningIds,
      phoneNumber,
    });
  }

  /**
   * Valider un numéro de téléphone Wave
   */
  validatePhoneNumber(phone: string): boolean {
    // Format Sénégal: +221 XX XXX XX XX
    const phoneRegex = /^\+221[0-9]{9}$/;
    return phoneRegex.test(phone.replace(/\s/g, ""));
  }

  /**
   * Formater un numéro de téléphone
   */
  formatPhoneNumber(phone: string): string {
    const cleaned = phone.replace(/\D/g, "");
    if (cleaned.startsWith("221")) {
      return `+${cleaned}`;
    }
    return `+221${cleaned}`;
  }

  /**
   * Calculer les frais Wave (simulation)
   */
  calculateFees(amount: number): {
    amount: number;
    fees: number;
    total: number;
  } {
    // Wave Sénégal: 1% de frais, plafonné à 5000 FCFA
    const feeRate = 0.01;
    const maxFee = 5000;
    const fees = Math.min(amount * feeRate, maxFee);

    return {
      amount,
      fees: Math.round(fees),
      total: Math.round(amount + fees),
    };
  }
}

// Export singleton
export const wavePaymentService = new WavePaymentService();

// Export des fonctions helper
export const {
  initiatePayment,
  checkTransactionStatus,
  processBulkPayment,
  validatePhoneNumber,
  formatPhoneNumber,
  calculateFees,
} = wavePaymentService;
