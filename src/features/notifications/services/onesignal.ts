// src/features/notifications/services/onesignal.ts

import type {
  Notification,
  NotificationType,
  NotificationPriority,
} from "@/types";

/**
 * Service OneSignal pour les notifications push
 * SIMULATION - En production, utilisation du SDK OneSignal
 */

interface OneSignalConfig {
  appId: string;
  safari_web_id?: string;
}

class OneSignalService {
  private initialized: boolean = false;
  private userId: string | null = null;
  private subscribers: Set<(notification: Notification) => void> = new Set();

  /**
   * Initialiser OneSignal
   * En production: OneSignal.init(config)
   */
  async init(config: OneSignalConfig): Promise<void> {
    if (this.initialized) {
      console.log("OneSignal already initialized");
      return;
    }

    console.log("Initializing OneSignal...", config);

    // Simulation d'initialisation
    return new Promise((resolve) => {
      setTimeout(() => {
        this.initialized = true;
        console.log("OneSignal initialized successfully");
        resolve();
      }, 500);
    });
  }

  /**
   * Demander la permission pour les notifications
   */
  async requestPermission(): Promise<boolean> {
    if (!this.initialized) {
      console.error("OneSignal not initialized");
      return false;
    }

    console.log("Requesting notification permission...");

    // Simulation - En production: Notification.requestPermission()
    return new Promise((resolve) => {
      setTimeout(() => {
        const granted = Math.random() > 0.2; // 80% de chance d'acceptation
        console.log(`Permission ${granted ? "granted" : "denied"}`);
        resolve(granted);
      }, 1000);
    });
  }

  /**
   * Enregistrer l'utilisateur
   */
  async setExternalUserId(userId: string): Promise<void> {
    if (!this.initialized) {
      throw new Error("OneSignal not initialized");
    }

    this.userId = userId;
    console.log("User registered:", userId);

    // En production: OneSignal.setExternalUserId(userId)
    return Promise.resolve();
  }

  /**
   * Envoyer une notification (côté serveur normalement)
   * SIMULATION pour la démo
   */
  async sendNotification(
    title: string,
    message: string,
    data?: Record<string, any>,
    priority: NotificationPriority = "medium"
  ): Promise<void> {
    if (!this.initialized) {
      console.error("OneSignal not initialized");
      return;
    }

    // Créer la notification
    const notification: Notification = {
      id: `notif_${Date.now()}`,
      userId: this.userId || "unknown",
      type: (data?.type as NotificationType) || "system",
      priority,
      title,
      message,
      data,
      read: false,
      createdAt: new Date(),
    };

    console.log("Sending notification:", notification);

    // Simuler l'envoi
    setTimeout(() => {
      this.notifySubscribers(notification);

      // Afficher une notification navigateur si permission accordée
      if ("Notification" in window && Notification.permission === "granted") {
        new Notification(title, {
          body: message,
          icon: "/icon.png",
          badge: "/badge.png",
          tag: notification.id,
        });
      }
    }, 500);
  }

  /**
   * S'abonner aux notifications
   */
  subscribe(callback: (notification: Notification) => void): () => void {
    this.subscribers.add(callback);

    // Retourner une fonction de désabonnement
    return () => {
      this.subscribers.delete(callback);
    };
  }

  /**
   * Notifier tous les abonnés
   */
  private notifySubscribers(notification: Notification): void {
    this.subscribers.forEach((callback) => callback(notification));
  }

  /**
   * Définir des tags utilisateur
   */
  async setTags(tags: Record<string, string>): Promise<void> {
    if (!this.initialized) {
      throw new Error("OneSignal not initialized");
    }

    console.log("Setting user tags:", tags);
    // En production: OneSignal.sendTags(tags)
    return Promise.resolve();
  }

  /**
   * Obtenir les tags utilisateur
   */
  async getTags(): Promise<Record<string, string>> {
    if (!this.initialized) {
      throw new Error("OneSignal not initialized");
    }

    // En production: OneSignal.getTags()
    return Promise.resolve({
      driver_id: this.userId || "unknown",
      driver_status: "active",
      city: "Dakar",
    });
  }

  /**
   * Vérifier si les notifications sont activées
   */
  async isSubscribed(): Promise<boolean> {
    if (!this.initialized) return false;

    // En production: OneSignal.isPushNotificationsEnabled()
    return Promise.resolve(true);
  }

  /**
   * Simuler l'envoi de notifications automatiques
   */
  startAutoNotifications(userId: string): void {
    this.userId = userId;

    // Simuler des notifications périodiques
    const scenarios = [
      {
        delay: 10000, // 10 secondes
        title: "Nouvelle course disponible",
        message: "Course de Plateau vers Almadies - 2500 FCFA",
        type: "new_ride",
        priority: "high" as NotificationPriority,
      },
      {
        delay: 25000, // 25 secondes
        title: "Paiement reçu",
        message: "Vous avez reçu 3570 FCFA via Wave",
        type: "payment_received",
        priority: "medium" as NotificationPriority,
      },
      {
        delay: 45000, // 45 secondes
        title: "Objectif atteint",
        message:
          "Félicitations ! Vous avez atteint votre objectif de la journée",
        type: "system",
        priority: "low" as NotificationPriority,
      },
    ];

    scenarios.forEach((scenario) => {
      setTimeout(() => {
        this.sendNotification(
          scenario.title,
          scenario.message,
          { type: scenario.type },
          scenario.priority
        );
      }, scenario.delay);
    });
  }
}

// Export singleton
export const oneSignalService = new OneSignalService();

// Export des fonctions helper
export const {
  init,
  requestPermission,
  setExternalUserId,
  sendNotification,
  subscribe,
  setTags,
  getTags,
  isSubscribed,
  startAutoNotifications,
} = oneSignalService;

// Configuration par défaut
export const ONE_SIGNAL_CONFIG: OneSignalConfig = {
  appId: "your-onesignal-app-id", // À remplacer en production
};
