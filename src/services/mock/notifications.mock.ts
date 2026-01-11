// src/services/mock/notifications.mock.ts

import type {
  Notification,
  NotificationType,
  NotificationPriority,
} from "@/types";
import { generateId } from "@/lib/utils";

/**
 * Service de données mock pour les notifications
 */

export const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: generateId(),
    userId: "driver_1",
    type: "new_ride",
    priority: "high",
    title: "Nouvelle course disponible",
    message:
      "Course de Plateau vers Almadies - Distance: 4.2 km - Prix: 2500 FCFA",
    data: { rideId: "ride_123", distance: 4.2, price: 2500 },
    read: false,
    actionUrl: "/dashboard/rides",
    actionLabel: "Voir la course",
    createdAt: new Date(Date.now() - 5 * 60 * 1000),
  },
  {
    id: generateId(),
    userId: "driver_1",
    type: "payment_received",
    priority: "medium",
    title: "Paiement reçu",
    message: "Vous avez reçu 3570 FCFA via Wave pour la course #4521",
    data: { earningId: "earning_456", amount: 3570, method: "wave" },
    read: false,
    actionUrl: "/dashboard/earnings",
    actionLabel: "Voir les recettes",
    createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
  },
  {
    id: generateId(),
    userId: "driver_1",
    type: "payment_overdue",
    priority: "urgent",
    title: "Paiement en retard",
    message: "Vous avez 1 paiement en retard de 3500 FCFA depuis 3 jours",
    data: { earningId: "earning_789", amount: 3500, daysPastDue: 3 },
    read: false,
    actionUrl: "/dashboard/earnings",
    actionLabel: "Encaisser maintenant",
    createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000),
  },
  {
    id: generateId(),
    userId: "driver_1",
    type: "rating_received",
    priority: "low",
    title: "Nouvelle évaluation",
    message: 'Moussa Diallo vous a donné 5 étoiles ⭐ "Excellent chauffeur!"',
    data: { rideId: "ride_321", rating: 5, customerId: "cust_111" },
    read: true,
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
    readAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
  },
  {
    id: generateId(),
    userId: "driver_1",
    type: "payment_pending",
    priority: "medium",
    title: "Paiement en attente",
    message: "2 paiements en attente pour un total de 6200 FCFA",
    data: { earningIds: ["earning_101", "earning_102"], totalAmount: 6200 },
    read: true,
    actionUrl: "/dashboard/earnings",
    actionLabel: "Gérer les paiements",
    createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000),
    readAt: new Date(Date.now() - 7 * 60 * 60 * 1000),
  },
  {
    id: generateId(),
    userId: "driver_1",
    type: "system",
    priority: "low",
    title: "Mise à jour disponible",
    message:
      "Une nouvelle version de l'application est disponible avec des améliorations de performance",
    read: true,
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
    readAt: new Date(Date.now() - 20 * 60 * 60 * 1000),
  },
  {
    id: generateId(),
    userId: "driver_1",
    type: "promotion",
    priority: "medium",
    title: "🎉 Bonus week-end",
    message: "Gagnez 20% de bonus sur toutes vos courses ce week-end!",
    data: { bonusRate: 0.2, startDate: "2026-01-11", endDate: "2026-01-12" },
    read: false,
    createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000),
    expiresAt: new Date(Date.now() + 36 * 60 * 60 * 1000),
  },
];

export function generateMockNotifications(count: number = 20): Notification[] {
  const notifications: Notification[] = [...MOCK_NOTIFICATIONS];

  const types: NotificationType[] = [
    "new_ride",
    "payment_received",
    "payment_pending",
    "payment_overdue",
    "rating_received",
    "system",
    "promotion",
  ];

  const priorities: NotificationPriority[] = [
    "low",
    "medium",
    "high",
    "urgent",
  ];

  const templates: Record<
    NotificationType,
    { title: string; getMessage: () => string }
  > = {
    new_ride: {
      title: "Nouvelle course disponible",
      getMessage: () =>
        `Course disponible - Distance: ${(Math.random() * 10 + 1).toFixed(1)} km`,
    },
    payment_received: {
      title: "Paiement reçu",
      getMessage: () =>
        `Vous avez reçu ${Math.floor(Math.random() * 5000 + 1000)} FCFA`,
    },
    payment_pending: {
      title: "Paiement en attente",
      getMessage: () =>
        `${Math.floor(Math.random() * 3 + 1)} paiements en attente`,
    },
    payment_overdue: {
      title: "Paiement en retard",
      getMessage: () =>
        `Paiement en retard de ${Math.floor(Math.random() * 5000 + 1000)} FCFA`,
    },
    rating_received: {
      title: "Nouvelle évaluation",
      getMessage: () =>
        `Vous avez reçu ${Math.floor(Math.random() * 2) + 4} étoiles`,
    },
    system: {
      title: "Message système",
      getMessage: () => "Notification système importante",
    },
    promotion: {
      title: "Promotion spéciale",
      getMessage: () =>
        `Bonus de ${Math.floor(Math.random() * 30 + 10)}% disponible`,
    },
    warning: {
      title: "Avertissement",
      getMessage: () =>
        "Nous avons détecté une activité inhabituelle sur votre compte",
    },
  };

  for (let i = 0; i < count; i++) {
    const typeIdx = Math.floor(Math.random() * types.length);
    const type = types[typeIdx]!;
    const template = templates[type];

    if (!template) continue;

    const hoursAgo = Math.random() * 72;
    const createdAt = new Date(Date.now() - hoursAgo * 60 * 60 * 1000);
    const isRead = Math.random() > 0.4;

    const priorityIdx = Math.floor(Math.random() * priorities.length);
    const priority = priorities[priorityIdx]!;

    notifications.push({
      id: generateId(),
      userId: "driver_1",
      type: type,
      priority: priority,
      title: template.title,
      message: template.getMessage(),
      data: {},
      read: isRead,
      createdAt,
      readAt: isRead
        ? new Date(createdAt.getTime() + Math.random() * 60 * 60 * 1000)
        : undefined,
    });
  }

  return notifications.sort(
    (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
  );
}

export function getUnreadCount(notifications: Notification[]): number {
  return notifications.filter((n) => !n.read).length;
}

export function getNotificationsByType(
  notifications: Notification[],
  type: NotificationType
): Notification[] {
  return notifications.filter((n) => n.type === type);
}
