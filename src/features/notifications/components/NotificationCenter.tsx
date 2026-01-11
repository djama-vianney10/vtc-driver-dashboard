// src/features/notifications/components/NotificationsCenter.tsx

"use client";

import { useState, useMemo } from "react";
import { Notification, NotificationType, NotificationPriority } from "@/types";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Bell,
  BellOff,
  Check,
  Trash2,
  Filter,
  Search,
  Settings,
  CheckCheck,
} from "lucide-react";
import NotificationItem from "./NotificationItem";
import { cn } from "@/lib/utils";

interface NotificationsCenterProps {
  notifications: Notification[];
  onMarkAsRead: (id: string) => void;
  onMarkAllAsRead: () => void;
  onDelete: (id: string) => void;
  compact?: boolean;
}

export default function NotificationsCenter({
  notifications,
  onMarkAsRead,
  onMarkAllAsRead,
  onDelete,
  compact = false,
}: NotificationsCenterProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState<NotificationType | "all">("all");
  const [priorityFilter, setPriorityFilter] = useState<NotificationPriority | "all">("all");
  const [activeTab, setActiveTab] = useState<"all" | "unread" | "read">("all");

  // Filtrer les notifications
  const filteredNotifications = useMemo(() => {
    return notifications.filter((notif) => {
      const matchesSearch =
        notif.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        notif.message.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesType = typeFilter === "all" || notif.type === typeFilter;
      const matchesPriority = priorityFilter === "all" || notif.priority === priorityFilter;
      const matchesTab =
        activeTab === "all" ||
        (activeTab === "unread" && !notif.read) ||
        (activeTab === "read" && notif.read);

      return matchesSearch && matchesType && matchesPriority && matchesTab;
    });
  }, [notifications, searchTerm, typeFilter, priorityFilter, activeTab]);

  const unreadCount = notifications.filter((n) => !n.read).length;
  const readCount = notifications.filter((n) => n.read).length;

  return (
    <div className="space-y-4">
      {/* Header avec actions */}
      <Card className="p-3 sm:p-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
              <Bell className="text-blue-600 dark:text-blue-400" size={20} />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">
                Centre de notifications
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                {unreadCount} non lue{unreadCount > 1 ? "s" : ""} sur {notifications.length}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            {unreadCount > 0 && (
              <Button
                onClick={onMarkAllAsRead}
                size="sm"
                variant="outline"
                className="text-xs flex-1 sm:flex-initial"
              >
                <CheckCheck size={14} className="mr-1" />
                Tout marquer lu
              </Button>
            )}
            <Button size="sm" variant="ghost" className="p-2">
              <Settings size={18} />
            </Button>
          </div>
        </div>
      </Card>

      {/* Filtres */}
      <Card className="p-3 sm:p-4">
        <div className="space-y-3">
          {/* Search */}
          <div className="relative">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              size={18}
            />
            <input
              type="text"
              placeholder="Rechercher une notification..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            />
          </div>

          {/* Filtres Type et Priorité */}
          <div className="flex flex-col sm:flex-row gap-2">
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as any)}
              className="flex-1 px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            >
              <option value="all">Tous les types</option>
              <option value="new_ride">Nouvelles courses</option>
              <option value="payment_received">Paiements reçus</option>
              <option value="payment_pending">Paiements en attente</option>
              <option value="payment_overdue">Paiements en retard</option>
              <option value="rating_received">Notes reçues</option>
              <option value="system">Système</option>
              <option value="promotion">Promotions</option>
              <option value="warning">Avertissements</option>
            </select>

            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value as any)}
              className="flex-1 px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            >
              <option value="all">Toutes les priorités</option>
              <option value="urgent">Urgent</option>
              <option value="high">Haute</option>
              <option value="medium">Moyenne</option>
              <option value="low">Basse</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as any)}>
        <TabsList className="grid w-full grid-cols-3 h-auto">
          <TabsTrigger value="all" className="text-xs sm:text-sm px-2 py-2">
            Toutes ({notifications.length})
          </TabsTrigger>
          <TabsTrigger value="unread" className="text-xs sm:text-sm px-2 py-2">
            Non lues ({unreadCount})
          </TabsTrigger>
          <TabsTrigger value="read" className="text-xs sm:text-sm px-2 py-2">
            Lues ({readCount})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-3 mt-4">
          {filteredNotifications.length === 0 ? (
            <Card className="p-8 sm:p-12 text-center">
              <BellOff className="mx-auto mb-4 text-gray-400" size={40} />
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
                {searchTerm || typeFilter !== "all" || priorityFilter !== "all"
                  ? "Aucune notification ne correspond à vos critères"
                  : "Vous n'avez aucune notification"}
              </p>
            </Card>
          ) : (
            filteredNotifications.map((notification) => (
              <NotificationItem
                key={notification.id}
                notification={notification}
                onMarkAsRead={onMarkAsRead}
                onDelete={onDelete}
                compact={compact}
              />
            ))
          )}
        </TabsContent>

        <TabsContent value="unread" className="space-y-3 mt-4">
          {filteredNotifications.filter((n) => !n.read).length === 0 ? (
            <Card className="p-8 sm:p-12 text-center">
              <CheckCheck className="mx-auto mb-4 text-green-500" size={40} />
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
                Toutes vos notifications ont été lues !
              </p>
            </Card>
          ) : (
            filteredNotifications
              .filter((n) => !n.read)
              .map((notification) => (
                <NotificationItem
                  key={notification.id}
                  notification={notification}
                  onMarkAsRead={onMarkAsRead}
                  onDelete={onDelete}
                  compact={compact}
                />
              ))
          )}
        </TabsContent>

        <TabsContent value="read" className="space-y-3 mt-4">
          {filteredNotifications.filter((n) => n.read).length === 0 ? (
            <Card className="p-8 sm:p-12 text-center">
              <Bell className="mx-auto mb-4 text-gray-400" size={40} />
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
                Aucune notification lue
              </p>
            </Card>
          ) : (
            filteredNotifications
              .filter((n) => n.read)
              .map((notification) => (
                <NotificationItem
                  key={notification.id}
                  notification={notification}
                  onMarkAsRead={onMarkAsRead}
                  onDelete={onDelete}
                  compact={compact}
                />
              ))
          )}
        </TabsContent>
      </Tabs>

      {/* Stats Footer */}
      {filteredNotifications.length > 0 && (
        <Card className="p-3 sm:p-4 bg-gray-50 dark:bg-gray-900">
          <div className="flex items-center justify-between text-xs sm:text-sm text-gray-600 dark:text-gray-400">
            <span>
              {filteredNotifications.length} notification{filteredNotifications.length > 1 ? "s" : ""} affichée{filteredNotifications.length > 1 ? "s" : ""}
            </span>
            {(searchTerm || typeFilter !== "all" || priorityFilter !== "all") && (
              <Button
                onClick={() => {
                  setSearchTerm("");
                  setTypeFilter("all");
                  setPriorityFilter("all");
                }}
                size="sm"
                variant="ghost"
                className="text-xs"
              >
                Réinitialiser les filtres
              </Button>
            )}
          </div>
        </Card>
      )}
    </div>
  );
}