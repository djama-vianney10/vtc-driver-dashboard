// src/features/notifications/components/NotificationItem.tsx

"use client";

import { useState } from "react";
import { Notification, NotificationType, NotificationPriority } from "@/types";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Bell,
  DollarSign,
  Star,
  AlertTriangle,
  Gift,
  Info,
  Car,
  Clock,
  Trash2,
  ExternalLink,
  Check,
} from "lucide-react";
import { getTimeAgo } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface NotificationItemProps {
  notification: Notification;
  onMarkAsRead: (id: string) => void;
  onDelete: (id: string) => void;
  compact?: boolean;
}

export default function NotificationItem({
  notification,
  onMarkAsRead,
  onDelete,
  compact = false,
}: NotificationItemProps) {
  const [isDeleting, setIsDeleting] = useState(false);

  const getIcon = (type: NotificationType) => {
    const iconProps = { size: compact ? 18 : 20, className: "flex-shrink-0" };
    
    switch (type) {
      case "new_ride":
        return <Car {...iconProps} className={cn(iconProps.className, "text-blue-600")} />;
      case "payment_received":
        return <DollarSign {...iconProps} className={cn(iconProps.className, "text-green-600")} />;
      case "payment_pending":
        return <Clock {...iconProps} className={cn(iconProps.className, "text-yellow-600")} />;
      case "payment_overdue":
        return <AlertTriangle {...iconProps} className={cn(iconProps.className, "text-red-600")} />;
      case "rating_received":
        return <Star {...iconProps} className={cn(iconProps.className, "text-yellow-500")} />;
      case "promotion":
        return <Gift {...iconProps} className={cn(iconProps.className, "text-purple-600")} />;
      case "warning":
        return <AlertTriangle {...iconProps} className={cn(iconProps.className, "text-orange-600")} />;
      default:
        return <Info {...iconProps} className={cn(iconProps.className, "text-gray-600")} />;
    }
  };

  const getPriorityColor = (priority: NotificationPriority) => {
    switch (priority) {
      case "urgent":
        return "border-l-red-500";
      case "high":
        return "border-l-orange-500";
      case "medium":
        return "border-l-blue-500";
      case "low":
        return "border-l-gray-400";
    }
  };

  const getTypeLabel = (type: NotificationType) => {
    const labels = {
      new_ride: "Nouvelle course",
      payment_received: "Paiement reçu",
      payment_pending: "Paiement en attente",
      payment_overdue: "Paiement en retard",
      rating_received: "Nouvelle note",
      system: "Système",
      promotion: "Promotion",
      warning: "Attention",
    };
    return labels[type] || "Notification";
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    setTimeout(() => {
      onDelete(notification.id);
    }, 300);
  };

  return (
    <Card
      className={cn(
        "transition-all duration-300 border-l-4",
        getPriorityColor(notification.priority),
        !notification.read && "bg-blue-50/50 dark:bg-blue-900/10",
        isDeleting && "opacity-0 scale-95",
        compact ? "p-3" : "p-4 sm:p-5"
      )}
    >
      <div className="flex items-start gap-3">
        {/* Icon */}
        <div
          className={cn(
            "p-2 rounded-lg flex-shrink-0",
            notification.read
              ? "bg-gray-100 dark:bg-gray-800"
              : "bg-blue-100 dark:bg-blue-900"
          )}
        >
          {getIcon(notification.type)}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <h3
                  className={cn(
                    "font-semibold truncate",
                    compact ? "text-sm" : "text-sm sm:text-base",
                    notification.read
                      ? "text-gray-700 dark:text-gray-300"
                      : "text-gray-900 dark:text-white"
                  )}
                >
                  {notification.title}
                </h3>
                {!notification.read && (
                  <span className="flex-shrink-0 w-2 h-2 bg-blue-600 rounded-full"></span>
                )}
              </div>
              <span
                className={cn(
                  "inline-block px-2 py-0.5 rounded-full text-xs font-medium mb-2",
                  notification.priority === "urgent" &&
                    "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100",
                  notification.priority === "high" &&
                    "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-100",
                  notification.priority === "medium" &&
                    "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100",
                  notification.priority === "low" &&
                    "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-100"
                )}
              >
                {getTypeLabel(notification.type)}
              </span>
            </div>

            {/* Time */}
            <span className="text-xs text-gray-500 dark:text-gray-400 flex-shrink-0">
              {getTimeAgo(notification.createdAt)}
            </span>
          </div>

          <p
            className={cn(
              "text-gray-600 dark:text-gray-400 mb-3",
              compact ? "text-xs line-clamp-2" : "text-sm"
            )}
          >
            {notification.message}
          </p>

          {/* Actions */}
          <div className="flex items-center gap-2 flex-wrap">
            {!notification.read && (
              <Button
                onClick={() => onMarkAsRead(notification.id)}
                size="sm"
                variant="outline"
                className="text-xs h-7 sm:h-8"
              >
                <Check size={14} className="mr-1" />
                Marquer comme lu
              </Button>
            )}

            {notification.actionUrl && (
              <Button
                size="sm"
                variant="default"
                className="text-xs h-7 sm:h-8 bg-blue-600 hover:bg-blue-700"
              >
                <ExternalLink size={14} className="mr-1" />
                {notification.actionLabel || "Voir détails"}
              </Button>
            )}

            <Button
              onClick={handleDelete}
              size="sm"
              variant="ghost"
              className="text-xs h-7 sm:h-8 text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 ml-auto"
            >
              <Trash2 size={14} className="mr-1" />
              Supprimer
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}