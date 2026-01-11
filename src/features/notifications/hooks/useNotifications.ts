import { useState, useEffect, useCallback } from "react";
import { Notification } from "@/types";
import { generateMockNotifications } from "@/services/mock/notifications.mock";

export function useNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    try {
      setLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 500));
      const mockNotifications = generateMockNotifications(20);
      setNotifications(mockNotifications);
      setError(null);
    } catch (err) {
      setError("Erreur lors du chargement des notifications");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = useCallback((notificationId: string) => {
    setNotifications((prev) =>
      prev.map((n) =>
        n.id === notificationId ? { ...n, read: true, readAt: new Date() } : n
      )
    );
  }, []);

  const markAllAsRead = useCallback(() => {
    setNotifications((prev) =>
      prev.map((n) => ({ ...n, read: true, readAt: new Date() }))
    );
  }, []);

  const deleteNotification = useCallback((notificationId: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== notificationId));
  }, []);

  const getUnreadCount = useCallback((): number => {
    return notifications.filter((n) => !n.read).length;
  }, [notifications]);

  const getByType = useCallback(
    (type: string): Notification[] => {
      return notifications.filter((n) => n.type === type);
    },
    [notifications]
  );

  return {
    notifications,
    loading,
    error,
    loadNotifications,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    getUnreadCount,
    getByType,
  };
}
