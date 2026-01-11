// src/features/chat/services/socket.ts

import { ChatMessage, TypingIndicator } from "@/types";
import { SOCKET_EVENTS } from "@/lib/constants";

/**
 * Service Socket.io pour le chat en temps réel
 * SIMULATION - En production, connexion réelle Socket.io
 */

type SocketEventCallback = (data: any) => void;

class SocketService {
  private connected: boolean = false;
  private listeners: Map<string, Set<SocketEventCallback>> = new Map();
  private simulationIntervals: NodeJS.Timeout[] = [];

  /**
   * Connexion au serveur Socket.io
   * SIMULATION - En production: io.connect(serverUrl)
   */
  connect(userId: string): void {
    if (this.connected) {
      console.log("Already connected to socket");
      return;
    }

    console.log("Connecting to socket server...");

    // Simulation de connexion
    setTimeout(() => {
      this.connected = true;
      this.emit(SOCKET_EVENTS.CONNECT, { userId });
      console.log("Connected to socket server");

      // Démarrer les simulations
      this.startSimulations();
    }, 500);
  }

  /**
   * Déconnexion
   */
  disconnect(): void {
    if (!this.connected) return;

    this.connected = false;
    this.emit(SOCKET_EVENTS.DISCONNECT, {});
    this.stopSimulations();
    console.log("Disconnected from socket server");
  }

  /**
   * Envoyer un message
   */
  sendMessage(conversationId: string, message: ChatMessage): void {
    if (!this.connected) {
      console.error("Not connected to socket");
      return;
    }

    // Simulation d'envoi
    setTimeout(() => {
      this.emit(SOCKET_EVENTS.MESSAGE, { conversationId, message });

      // Simuler une réponse du support après 2-5 secondes
      if (message.senderRole === "driver") {
        const responseDelay = 2000 + Math.random() * 3000;
        setTimeout(() => {
          this.simulateSupportResponse(conversationId);
        }, responseDelay);
      }
    }, 100);
  }

  /**
   * Indiquer que l'utilisateur tape
   */
  sendTypingIndicator(conversationId: string, isTyping: boolean): void {
    if (!this.connected) return;

    const indicator: TypingIndicator = {
      conversationId,
      userId: "current_user",
      userName: "Vous",
      isTyping,
    };

    this.emit(SOCKET_EVENTS.TYPING, indicator);
  }

  /**
   * S'abonner à un événement
   */
  on(event: string, callback: SocketEventCallback): void {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    this.listeners.get(event)!.add(callback);
  }

  /**
   * Se désabonner d'un événement
   */
  off(event: string, callback: SocketEventCallback): void {
    if (this.listeners.has(event)) {
      this.listeners.get(event)!.delete(callback);
    }
  }

  /**
   * Émettre un événement
   */
  private emit(event: string, data: any): void {
    if (this.listeners.has(event)) {
      this.listeners.get(event)!.forEach((callback) => callback(data));
    }
  }

  /**
   * Simuler une réponse du support
   */
  private simulateSupportResponse(conversationId: string): void {
    const responses = [
      "Bonjour ! Comment puis-je vous aider aujourd'hui ?",
      "Je vérifie votre demande, un instant s'il vous plaît.",
      "Merci pour votre message. Un agent va vous répondre dans quelques instants.",
      "Je consulte votre dossier. Pouvez-vous me donner plus de détails ?",
      "Nous avons bien reçu votre demande et nous la traitons.",
    ];

    const randomIndex = Math.floor(Math.random() * responses.length);
    const selectedResponse =
      responses[randomIndex] ||
      "Merci de votre message, nous vous revenons au plus tôt.";

    const message: ChatMessage = {
      id: `msg_${Date.now()}`,
      conversationId,
      senderId: "support_1",
      senderName: "Support VTC",
      senderRole: "support",
      type: "text",
      content: selectedResponse,
      createdAt: new Date(),
    };

    this.emit(SOCKET_EVENTS.MESSAGE, { conversationId, message });
  }

  /**
   * Démarrer les simulations d'événements
   */
  private startSimulations(): void {
    // Simuler des notifications de nouvelles courses
    const rideInterval = setInterval(() => {
      if (this.connected && Math.random() > 0.7) {
        this.emit(SOCKET_EVENTS.NEW_RIDE, {
          rideId: `ride_${Date.now()}`,
          pickup: "Plateau, Dakar",
          dropoff: "Almadies, Dakar",
          distance: (Math.random() * 10 + 1).toFixed(1),
          price: Math.floor(Math.random() * 5000 + 1500),
          estimatedTime: Math.floor(Math.random() * 30 + 10),
        });
      }
    }, 30000); // Toutes les 30 secondes

    this.simulationIntervals.push(rideInterval);
  }

  /**
   * Arrêter les simulations
   */
  private stopSimulations(): void {
    this.simulationIntervals.forEach((interval) => clearInterval(interval));
    this.simulationIntervals = [];
  }

  /**
   * Vérifier si connecté
   */
  isConnected(): boolean {
    return this.connected;
  }
}

// Export singleton
export const socketService = new SocketService();

// Export des fonctions helper
export const {
  connect,
  disconnect,
  sendMessage,
  sendTypingIndicator,
  on,
  off,
  isConnected,
} = socketService;
