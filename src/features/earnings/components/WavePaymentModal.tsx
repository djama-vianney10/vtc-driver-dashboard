// src/features/earnings/components/OwnerPaymentModal.tsx

"use client";

import { useState } from "react";
import { X, CreditCard, CheckCircle, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import { wavePaymentService } from "@/services/wave-payment";

interface OwnerPaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  ownerShare: number;
  period: string;
  onSuccess?: () => void;
}

type PaymentStep = 'input' | 'confirming' | 'processing' | 'success' | 'error';

export default function OwnerPaymentModal({
  isOpen,
  onClose,
  ownerShare,
  period,
  onSuccess,
}: OwnerPaymentModalProps) {
  const [phoneNumber, setPhoneNumber] = useState("+221 ");
  const [step, setStep] = useState<PaymentStep>('input');
  const [error, setError] = useState<string>("");
  const [transactionId, setTransactionId] = useState<string>("");

  if (!isOpen) return null;

  const handlePayment = async () => {
    setError("");

    // Validation du numéro
    if (!wavePaymentService.validatePhoneNumber(phoneNumber)) {
      setError("Numéro de téléphone invalide. Format: +221 XX XXX XX XX");
      return;
    }

    setStep('confirming');

    // Confirmer le paiement
    setTimeout(async () => {
      setStep('processing');

      try {
        const result = await wavePaymentService.initiatePayment({
          amount: ownerShare,
          currency: 'XOF',
          earningIds: [`owner_payment_${Date.now()}`],
          phoneNumber: phoneNumber,
        });

        if (result.success) {
          setTransactionId(result.transactionId);
          setStep('success');
          
          // Appeler le callback de succès après un délai
          setTimeout(() => {
            onSuccess?.();
            handleClose();
          }, 3000);
        } else {
          setError(result.message || "Le paiement a échoué");
          setStep('error');
        }
      } catch (err) {
        setError("Une erreur est survenue lors du paiement");
        setStep('error');
        console.error(err);
      }
    }, 1500);
  };

  const handleClose = () => {
    setStep('input');
    setPhoneNumber("+221 ");
    setError("");
    setTransactionId("");
    onClose();
  };

  const renderContent = () => {
    switch (step) {
      case 'input':
        return (
          <>
            <div className="p-6 space-y-6">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Payer le Propriétaire
                </h3>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                  Effectuez le paiement de la part du propriétaire via Wave
                </p>
              </div>

              {/* Montant */}
              <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-blue-900 dark:text-blue-300">
                    Période: {period}
                  </span>
                  <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                    {formatCurrency(ownerShare)}
                  </span>
                </div>
              </div>

              {/* Détails */}
              <div className="space-y-3 text-sm">
                <div className="flex justify-between py-2 border-b border-gray-200 dark:border-gray-700">
                  <span className="text-gray-600 dark:text-gray-400">Montant brut</span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {formatCurrency(ownerShare)}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-200 dark:border-gray-700">
                  <span className="text-gray-600 dark:text-gray-400">Frais Wave (1%)</span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {formatCurrency(ownerShare * 0.01)}
                  </span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-gray-900 dark:text-white font-medium">Total à payer</span>
                  <span className="font-bold text-lg text-gray-900 dark:text-white">
                    {formatCurrency(ownerShare + (ownerShare * 0.01))}
                  </span>
                </div>
              </div>

              {/* Numéro Wave */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Numéro Wave du propriétaire
                </label>
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="+221 77 123 45 67"
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                />
                <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                  Format: +221 XX XXX XX XX
                </p>
              </div>

              {error && (
                <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg flex items-center gap-2">
                  <AlertCircle size={20} className="text-red-600 dark:text-red-400 flex-shrink-0" />
                  <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
                </div>
              )}

              {/* Info */}
              <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  💡 Le paiement sera effectué immédiatement via Wave. Assurez-vous que le numéro est correct.
                </p>
              </div>
            </div>

            <div className="p-6 bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 flex gap-3">
              <Button
                onClick={handleClose}
                className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-white"
              >
                Annuler
              </Button>
              <Button
                onClick={handlePayment}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
              >
                <CreditCard size={20} className="mr-2" />
                Payer maintenant
              </Button>
            </div>
          </>
        );

      case 'confirming':
        return (
          <div className="p-12 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full mb-4">
              <CreditCard size={32} className="text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              Confirmation du paiement
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Connexion à Wave en cours...
            </p>
          </div>
        );

      case 'processing':
        return (
          <div className="p-12 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full mb-4 animate-pulse">
              <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              Traitement en cours
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Paiement de {formatCurrency(ownerShare)} en cours...
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-500">
              Veuillez ne pas fermer cette fenêtre
            </p>
          </div>
        );

      case 'success':
        return (
          <div className="p-12 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full mb-4">
              <CheckCircle size={40} className="text-green-600 dark:text-green-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Paiement réussi !
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              {formatCurrency(ownerShare)} transféré avec succès
            </p>
            <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4 mb-4">
              <p className="text-sm text-green-800 dark:text-green-300">
                ID Transaction: <span className="font-mono">{transactionId}</span>
              </p>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-500">
              Fermeture automatique dans quelques instants...
            </p>
          </div>
        );

      case 'error':
        return (
          <div className="p-12 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 dark:bg-red-900 rounded-full mb-4">
              <AlertCircle size={40} className="text-red-600 dark:text-red-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Échec du paiement
            </h3>
            <p className="text-red-600 dark:text-red-400 mb-6">
              {error}
            </p>
            <Button
              onClick={() => setStep('input')}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              Réessayer
            </Button>
          </div>
        );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <Card className="relative w-full max-w-md max-h-[90vh] overflow-y-auto animate-in fade-in-0 zoom-in-95 duration-200">
        {step === 'input' && (
          <button
            onClick={handleClose}
            className="absolute right-4 top-4 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <X size={20} className="text-gray-500" />
          </button>
        )}
        
        {renderContent()}
      </Card>
    </div>
  );
}