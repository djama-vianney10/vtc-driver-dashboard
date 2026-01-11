"use client"

import { useMemo } from "react";
import { useRides } from "@/features/rides/hooks/useRides";
import { useEarnings } from "@/features/earnings/hooks/useEarnings";
import { useNotifications } from "@/features/notifications/hooks/useNotifications";
import type { Notification } from "@/types";
import KPICard from "@/components/common/KPICard";
import EarningsChart from "@/components/charts/EarningsChart";
import RidesChart from "@/components/charts/RidesChart";
import PerformanceChart from "@/components/charts/PerformanceChart";
import RidesTable from "@/components/tables/RidesTable";
import PaymentsTable from "@/components/tables/PaymentsTable";
import DashboardSkeleton from "@/components/common/DashboardSkeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function DashboardPageOverview() {
  const {
    rides,
    loading: ridesLoading,
    getStats,
    getCompletedRides,
  } = useRides();
  
  const { earnings, loading: earningsLoading, getSummary } = useEarnings();
  const { notifications, loading: notificationsLoading } = useNotifications();

  const stats = useMemo(() => {
    if (!ridesLoading && rides.length > 0) {
      return getStats();
    }
    return null;
  }, [ridesLoading, rides, getStats]);

  const earnings30d = useMemo(() => {
    if (!earningsLoading && earnings.length > 0) {
      return getSummary("month");
    }
    return null;
  }, [earningsLoading, earnings, getSummary]);

  const completedRides = useMemo(() => {
    return getCompletedRides();
  }, [getCompletedRides]);

  const unreadNotifications = useMemo(() => {
    return notifications.filter((n: Notification) => !n.read).length;
  }, [notifications]);

  const isLoading = ridesLoading || earningsLoading || notificationsLoading;

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center p-4">
        <DashboardSkeleton />
      </div>
    );
  }

  return (
    <div className="space-y-6 sm:space-y-8 p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white">
          Tableau de bord
        </h1>
        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
          Bienvenue ! Voici un aperçu de vos performances.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-3 sm:gap-4 grid-cols-1 xs:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Courses aujourd'hui"
          value={stats?.total || 0}
          trend={{ value: 12, isPositive: true }}
          icon="Activity"
          color="blue"
        />
        <KPICard
          title="Revenus (30j)"
          value={`${(earnings30d?.totalGross || 0).toLocaleString()} FCFA`}
          trend={{ value: 8, isPositive: true }}
          icon="DollarSign"
          color="green"
        />
        <KPICard
          title="Note moyenne"
          value={`${(stats?.averageRating || 0).toFixed(1)}/5`}
          trend={{ value: 2, isPositive: true }}
          icon="Star"
          color="yellow"
        />
        <KPICard
          title="Notifications"
          value={unreadNotifications}
          trend={{ value: 0, isPositive: true }}
          icon="Bell"
          color="red"
        />
      </div>

      {/* Charts Tab Section */}
      <Tabs defaultValue="earnings" className="w-full">
        <TabsList className="grid w-full grid-cols-3 h-auto">
          <TabsTrigger value="earnings" className="text-xs sm:text-sm px-2 py-2">
            Revenus
          </TabsTrigger>
          <TabsTrigger value="rides" className="text-xs sm:text-sm px-2 py-2">
            Courses
          </TabsTrigger>
          <TabsTrigger value="performance" className="text-xs sm:text-sm px-2 py-2">
            Performance
          </TabsTrigger>
        </TabsList>

        <TabsContent value="earnings" className="space-y-4 mt-4">
          <EarningsChart data={earnings} />
        </TabsContent>

        <TabsContent value="rides" className="space-y-4 mt-4">
          <RidesChart data={rides} />
        </TabsContent>

        <TabsContent value="performance" className="space-y-4 mt-4">
          <PerformanceChart data={stats} />
        </TabsContent>
      </Tabs>

      {/* Tables Section */}
      <div className="grid gap-6 sm:gap-8 grid-cols-1 xl:grid-cols-2">
        {/* Recent Rides */}
        <div className="space-y-3 sm:space-y-4">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white">
            Dernières courses
          </h2>
          <div className="overflow-x-auto">
            <RidesTable rides={completedRides.slice(0, 5)} />
          </div>
        </div>

        {/* Recent Payments */}
        <div className="space-y-3 sm:space-y-4">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white">
            Derniers paiements
          </h2>
          <div className="overflow-x-auto">
            <PaymentsTable earnings={earnings.slice(0, 5)} />
          </div>
        </div>
      </div>
    </div>
  );
}