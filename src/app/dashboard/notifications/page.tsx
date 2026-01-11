// src/app/dashboard/notifications/page.tsx

"use client";

import { useEffect, useMemo, useState } from "react";
import { useNotifications } from "@/features/notifications/hooks/useNotifications";
import { oneSignalService } from "@/features/notifications/services/onesignal";
import NotificationsCenter from "@/features/notifications/components/NotificationCenter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Bell,
  BellRing,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  Settings,
  RefreshCw,
} from "lucide-react";
import DashboardSkeleton from "@/components/common/DashboardSkeleton";
import { NotificationType, NotificationPriority } from "@/types";

export default function NotificationsPage() {
  const {
    notifications,
    loading,
    error,
    loadNotifications,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    getUnreadCount,
    getByType,
  } = useNotifications();

  const [oneSignalEnabled, setOneSignalEnabled] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Initialiser OneSignal
  useEffect(() => {
    const initOneSignal = async () => {
      try {
        await oneSignalService.init({
          appId: "your-onesignal-app-id",
        });

        const permission = await oneSignalService.requestPermission();
        setOneSignalEnabled(permission);

        if (permission) {
          await oneSignalService.setExternalUserId("driver_123");
          // Démarrer les notifications automatiques (simulation)
          oneSignalService.startAutoNotifications("driver_123");
        }
      } catch (err) {
        console.error("OneSignal initialization error:", err);
      }
    };

    initOneSignal();
  }, []);

  // Statistiques
  const stats = useMemo(() => {
    const total = notifications.length;
    const unread = getUnreadCount();
    const read = total - unread;

    const byType: Record<NotificationType, number> = {
      new_ride: getByType("new_ride").length,
      payment_received: getByType("payment_received").length,
      payment_pending: getByType("payment_pending").length,
      payment_overdue: getByType("payment_overdue").length,
      rating_received: getByType("rating_received").length,
      system: getByType("system").length,
      promotion: getByType("promotion").length,
      warning: getByType("warning").length,
    };

    const byPriority: Record<NotificationPriority, number> = {
      urgent: notifications.filter((n) => n.priority === "urgent").length,
      high: notifications.filter((n) => n.priority === "high").length,
      medium: notifications.filter((n) => n.priority === "medium").length,
      low: notifications.filter((n) => n.priority === "low").length,
    };

    return { total, unread, read, byType, byPriority };
  }, [notifications, getUnreadCount, getByType]);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await loadNotifications();
    setTimeout(() => setIsRefreshing(false), 500);
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center p-4">
        <DashboardSkeleton />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 sm:p-6 lg:p-8">
        <Card className="p-6 sm:p-8 text-center border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20">
          <AlertCircle className="mx-auto mb-4 text-red-600" size={48} />
          <h2 className="text-lg sm:text-xl font-semibold text-red-900 dark:text-red-300 mb-2">
            Erreur de chargement
          </h2>
          <p className="text-sm sm:text-base text-red-700 dark:text-red-400 mb-4">
            {error}
          </p>
          <Button onClick={loadNotifications} variant="outline" className="border-red-300">
            <RefreshCw size={16} className="mr-2" />
            Réessayer
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-6 p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white">
            Notifications
          </h1>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mt-1">
            Restez informé de toutes vos activités
          </p>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Button
            onClick={handleRefresh}
            variant="outline"
            size="sm"
            disabled={isRefreshing}
            className="flex-1 sm:flex-initial"
          >
            <RefreshCw
              size={16}
              className={`mr-2 ${isRefreshing ? "animate-spin" : ""}`}
            />
            Actualiser
          </Button>
          <Button size="sm" variant="ghost" className="p-2">
            <Settings size={18} />
          </Button>
        </div>
      </div>

      {/* Statistiques */}
      <div className="grid gap-3 sm:gap-4 lg:gap-6 grid-cols-2 lg:grid-cols-4">
        <Card className="p-4 sm:p-5 lg:p-6 hover:shadow-lg transition-shadow duration-300">
          <div className="flex items-center gap-3">
            <div className="p-2 sm:p-3 bg-blue-100 dark:bg-blue-900 rounded-lg flex-shrink-0">
              <Bell className="text-blue-600 dark:text-blue-400" size={20} />
            </div>
            <div className="min-w-0">
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 truncate">
                Total
              </p>
              <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                {stats.total}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-4 sm:p-5 lg:p-6 hover:shadow-lg transition-shadow duration-300">
          <div className="flex items-center gap-3">
            <div className="p-2 sm:p-3 bg-orange-100 dark:bg-orange-900 rounded-lg flex-shrink-0">
              <BellRing className="text-orange-600 dark:text-orange-400" size={20} />
            </div>
            <div className="min-w-0">
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 truncate">
                Non lues
              </p>
              <p className="text-xl sm:text-2xl font-bold text-orange-600 dark:text-orange-400">
                {stats.unread}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-4 sm:p-5 lg:p-6 hover:shadow-lg transition-shadow duration-300">
          <div className="flex items-center gap-3">
            <div className="p-2 sm:p-3 bg-green-100 dark:bg-green-900 rounded-lg flex-shrink-0">
              <CheckCircle className="text-green-600 dark:text-green-400" size={20} />
            </div>
            <div className="min-w-0">
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 truncate">
                Lues
              </p>
              <p className="text-xl sm:text-2xl font-bold text-green-600 dark:text-green-400">
                {stats.read}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-4 sm:p-5 lg:p-6 hover:shadow-lg transition-shadow duration-300">
          <div className="flex items-center gap-3">
            <div className="p-2 sm:p-3 bg-purple-100 dark:bg-purple-900 rounded-lg flex-shrink-0">
              <TrendingUp className="text-purple-600 dark:text-purple-400" size={20} />
            </div>
            <div className="min-w-0">
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 truncate">
                Urgentes
              </p>
              <p className="text-xl sm:text-2xl font-bold text-purple-600 dark:text-purple-400">
                {stats.byPriority.urgent + stats.byPriority.high}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* OneSignal Status */}
      {oneSignalEnabled && (
        <Card className="p-4 bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
          <div className="flex items-center gap-3">
            <CheckCircle className="text-green-600 dark:text-green-400 flex-shrink-0" size={20} />
            <div>
              <p className="text-sm font-medium text-green-900 dark:text-green-300">
                Notifications push activées
              </p>
              <p className="text-xs text-green-700 dark:text-green-400">
                Vous recevrez des notifications en temps réel
              </p>
            </div>
          </div>
        </Card>
      )}

      {/* Répartition par type */}
      <Card className="p-4 sm:p-6">
        <h2 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Répartition par type
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {Object.entries(stats.byType).map(([type, count]) => (
            <div
              key={type}
              className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg text-center"
            >
              <p className="text-xs text-gray-600 dark:text-gray-400 mb-1 truncate">
                {type.replace(/_/g, " ")}
              </p>
              <p className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                {count}
              </p>
            </div>
          ))}
        </div>
      </Card>

      {/* Centre de notifications */}
      <NotificationsCenter
        notifications={notifications}
        onMarkAsRead={markAsRead}
        onMarkAllAsRead={markAllAsRead}
        onDelete={deleteNotification}
      />
    </div>
  );
}