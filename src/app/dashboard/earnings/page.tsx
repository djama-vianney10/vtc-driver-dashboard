// src/app/dashboard/earnings/page.tsx

"use client";

import { useState } from "react";
import { useEarnings } from "@/features/earnings/hooks/useEarnings";
import OwnerPaymentModal from "@/features/earnings/components/WavePaymentModal";
import EarningsChart from "@/components/charts/EarningsChart";
import PaymentsTable from "@/components/tables/PaymentsTable";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  TrendingUp,
  Wallet,
  CreditCard,
  ArrowUpRight,
  Clock,
  CheckCircle,
  AlertCircle,
  Coins,
  Zap,
} from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import DashboardSkeleton from "@/components/common/DashboardSkeleton";

export default function EarningsPage() {
  const { earnings, loading, getSummary, getPending, getPaid, getOverdue } = useEarnings();
  const [showOwnerPayment, setShowOwnerPayment] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState<"day" | "week" | "month">("month");

  const summary = getSummary(selectedPeriod);
  const pendingEarnings = getPending();
  const paidEarnings = getPaid();
  const overdueEarnings = getOverdue();

  const ownerShare = summary.totalGross * 0.30;
  const driverShare = summary.totalGross * 0.70;

  const getPeriodLabel = () => {
    switch (selectedPeriod) {
      case "day":
        return "Aujourd'hui";
      case "week":
        return "Cette semaine";
      case "month":
        return "Ce mois";
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <DashboardSkeleton />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Recettes & Paiements
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Gérez vos revenus et effectuez vos paiements
          </p>
        </div>

        <Button
          onClick={() => setShowOwnerPayment(true)}
          className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg hover:shadow-xl transition-all duration-200 flex items-center gap-2"
        >
          Payer Propriétaire
        </Button>
      </div>

      {/* Sélecteur de période */}
      <div className="flex gap-2">
        {(["day", "week", "month"] as const).map((period) => (
          <Button
            key={period}
            onClick={() => setSelectedPeriod(period)}
            variant={selectedPeriod === period ? "default" : "outline"}
            size="sm"
          >
            {period === "day" ? "Jour" : period === "week" ? "Semaine" : "Mois"}
          </Button>
        ))}
      </div>

      {/* KPI Cards */}
      <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        {/* Revenus Bruts */}
        <Card className="p-6 border-l-4 border-l-blue-500
                        bg-white/70 dark:bg-gray-950/70 backdrop-blur-2xl backdrop-saturate-150
                        border border-white/20 dark:border-white/10 rounded-xl hover:shadow-lg transition-shadow duration-300">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg">
              <Coins className="text-blue-600 dark:text-blue-400" size={24} />
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600 dark:text-gray-400">Revenus Bruts</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {formatCurrency(summary.totalGross)}
              </p>
            </div>
          </div>
          <div className="flex items-center text-sm">
            <ArrowUpRight className="text-green-500 mr-1" size={16} />
            <span className="text-green-500 font-medium">+8.2%</span>
            <span className="text-gray-500 dark:text-gray-400 ml-1">vs période précédente</span>
          </div>
        </Card>

        {/* Part Chauffeur */}
        <Card className="p-6 border-l-4 border-l-green-500
                        bg-white/70 dark:bg-gray-950/70 backdrop-blur-2xl backdrop-saturate-150
                        border border-white/20 dark:border-white/10 rounded-xl hover:shadow-lg transition-shadow duration-300">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-green-100 dark:bg-green-900 rounded-lg">
              <TrendingUp className="text-green-600 dark:text-green-400" size={24} />
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600 dark:text-gray-400">Votre Part (70%)</p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                {formatCurrency(driverShare)}
              </p>
            </div>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Après déduction de la part propriétaire
          </p>
        </Card>

        {/* Part Propriétaire */}
        <Card className="p-6 border-l-4 border-l-orange-500
                        bg-white/70 dark:bg-gray-950/70 backdrop-blur-2xl backdrop-saturate-150
                        border border-white/20 dark:border-white/10 rounded-xl hover:shadow-lg transition-shadow duration-300">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-orange-100 dark:bg-orange-900 rounded-lg">
              <Wallet className="text-orange-600 dark:text-orange-400" size={24} />
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600 dark:text-gray-400">Part Propriétaire (30%)</p>
              <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">
                {formatCurrency(ownerShare)}
              </p>
            </div>
          </div>

          <Button
            onClick={() => setShowOwnerPayment(true)}
            size="sm"
            variant="outline"
            className="w-full text-orange-600 hover:bg-orange-50 dark:hover:bg-orange-900/20 flex items-center justify-center gap-2"
          >
            <Zap size={16} />
            Payer via Wave
          </Button>
        </Card>

        {/* Commission Plateforme */}
        <Card className="p-6 border-l-4 border-l-purple-500
                        bg-white/70 dark:bg-gray-950/70 backdrop-blur-2xl backdrop-saturate-150
                        border border-white/20 dark:border-white/10 rounded-xl hover:shadow-lg transition-shadow duration-300">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-lg">
              <CreditCard className="text-purple-600 dark:text-purple-400" size={24} />
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600 dark:text-gray-400">Commission (15%)</p>
              <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                {formatCurrency(summary.totalCommission)}
              </p>
            </div>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Commission de la plateforme
          </p>
        </Card>
      </div>

      {/* KPI Paiements */}
      <div className="grid gap-6 grid-cols-1 md:grid-cols-3">
        {/* Paiements Reçus */}
        <Card className="p-6 bg-white/70 dark:bg-gray-950/70 backdrop-blur-2xl backdrop-saturate-150
                        border border-white/20 dark:border-white/10 rounded-xl hover:shadow-lg transition-shadow duration-300">
          <div className="flex items-center gap-3 mb-3">
            <CheckCircle className="text-green-500" size={24} />
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Paiements Reçus</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{paidEarnings.length}</p>
            </div>
          </div>
          <p className="text-lg font-semibold text-green-600 dark:text-green-400">
            {formatCurrency(paidEarnings.reduce((sum, e) => sum + e.amount, 0))}
          </p>
        </Card>

        {/* En Attente */}
        <Card className="p-6 bg-white/70 dark:bg-gray-950/70 backdrop-blur-2xl backdrop-saturate-150
                        border border-white/20 dark:border-white/10 rounded-xl hover:shadow-lg transition-shadow duration-300">
          <div className="flex items-center gap-3 mb-3">
            <Clock className="text-yellow-500" size={24} />
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">En Attente</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{pendingEarnings.length}</p>
            </div>
          </div>
          <p className="text-lg font-semibold text-yellow-600 dark:text-yellow-400">
            {formatCurrency(pendingEarnings.reduce((sum, e) => sum + e.amount, 0))}
          </p>
        </Card>

        {/* En Retard */}
        <Card className="p-6 bg-white/70 dark:bg-gray-950/70 backdrop-blur-2xl backdrop-saturate-150
                        border border-white/20 dark:border-white/10 rounded-xl hover:shadow-lg transition-shadow duration-300">
          <div className="flex items-center gap-3 mb-3">
            <AlertCircle className="text-red-500" size={24} />
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">En Retard</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{overdueEarnings.length}</p>
            </div>
          </div>
          <p className="text-lg font-semibold text-red-600 dark:text-red-400">
            {formatCurrency(overdueEarnings.reduce((sum, e) => sum + e.amount, 0))}
          </p>
        </Card>
      </div>

      {/* Graphiques & Tableau */}
      <Tabs defaultValue="chart" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="chart">Graphique des Revenus</TabsTrigger>
          <TabsTrigger value="table">Historique des Paiements</TabsTrigger>
        </TabsList>

        <TabsContent value="chart" className="space-y-4">
          <EarningsChart data={earnings} />
        </TabsContent>

        <TabsContent value="table" className="space-y-4">
          <PaymentsTable earnings={earnings.slice(0, 20)} />
        </TabsContent>
      </Tabs>

      {/* Modal Paiement Propriétaire */}
      <OwnerPaymentModal
        isOpen={showOwnerPayment}
        onClose={() => setShowOwnerPayment(false)}
        ownerShare={ownerShare}
        period={getPeriodLabel()}
        onSuccess={() => console.log("✅ Paiement propriétaire effectué")}
      />
    </div>
  );
}
