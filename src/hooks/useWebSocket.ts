import { useEffect, useState, useCallback, useRef } from "react";

interface WebSocketMessage {
  type: string;
  data: any;
  timestamp: Date;
}

interface UseWebSocketOptions {
  onMessage?: (message: WebSocketMessage) => void;
  onConnect?: () => void;
  onDisconnect?: () => void;
  onError?: (error: Error) => void;
  reconnect?: boolean;
  reconnectInterval?: number;
}

export function useWebSocket(
  url: string,
  options: UseWebSocketOptions = {}
) {
  const [isConnected, setIsConnected] = useState(false);
  const [lastMessage, setLastMessage] =
    useState<WebSocketMessage | null>(null);
  const [error, setError] = useState<Error | null>(null);

  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const {
    onMessage,
    onConnect,
    onDisconnect,
    reconnect = true,
    reconnectInterval = 5000,
  } = options;

  /* =========================
     Gestion des messages
     ========================= */

  const handleIncomingMessage = useCallback(
    (message: WebSocketMessage) => {
      console.log("[WebSocket] 📥 Message reçu :", message);
      setLastMessage(message);
      onMessage?.(message);
    },
    [onMessage]
  );

  /* =========================
     Simulation messages
     ========================= */

  const startMessageSimulation = useCallback(() => {
    intervalRef.current = setInterval(() => {
      const messageTypes = [
        {
          type: "new_ride",
          data: {
            rideId: `ride_${Date.now()}`,
            distance: Math.random() * 10,
          },
        },
        {
          type: "ride_update",
          data: { rideId: "ride_123", status: "completed" },
        },
        {
          type: "payment_update",
          data: { amount: Math.floor(Math.random() * 5000 + 1000) },
        },
        {
          type: "notification",
          data: {
            title: "Nouveau message",
            message: "Vous avez reçu un message",
          },
        },
      ];

      const randomMessage =
        messageTypes[Math.floor(Math.random() * messageTypes.length)];

      const message: WebSocketMessage = {
        type: randomMessage!.type,
        data: randomMessage!.data,
        timestamp: new Date(),
      };

      handleIncomingMessage(message);
    }, 30000);
  }, [handleIncomingMessage]);

  const stopMessageSimulation = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  /* =========================
     Connexion / Déconnexion
     ========================= */

  const connect = useCallback(() => {
    console.log("[WebSocket] 🔌 Connexion à :", url);

    setTimeout(() => {
      setIsConnected(true);
      setError(null);
      console.log("[WebSocket] ✅ Connecté");
      onConnect?.();
      startMessageSimulation();
    }, 1000);
  }, [url, onConnect, startMessageSimulation]);

  const disconnect = useCallback(() => {
    console.log("[WebSocket] 🔌 Déconnexion");
    setIsConnected(false);
    stopMessageSimulation();
    onDisconnect?.();
  }, [onDisconnect, stopMessageSimulation]);

  const sendMessage = useCallback(
    (type: string, data: any) => {
      if (!isConnected) {
        console.warn("[WebSocket] ⚠️ Non connecté");
        return;
      }

      console.log("[WebSocket] 📤 Envoi :", { type, data });

      setTimeout(() => {
        const response: WebSocketMessage = {
          type: `${type}_response`,
          data: { ...data, status: "received" },
          timestamp: new Date(),
        };
        handleIncomingMessage(response);
      }, 500);
    },
    [isConnected, handleIncomingMessage]
  );

  /* =========================
     Effets
     ========================= */

  // Connexion initiale
  useEffect(() => {
    connect();

    return () => {
      disconnect();
      stopMessageSimulation();
    };
  }, [connect, disconnect, stopMessageSimulation]);

  // Reconnexion automatique
  useEffect(() => {
    if (!isConnected && reconnect && !error) {
      const timer = setTimeout(connect, reconnectInterval);
      return () => clearTimeout(timer);
    }

    return undefined;
  }, [isConnected, reconnect, reconnectInterval, error, connect]);

  /* =========================
     API exposée
     ========================= */

  return {
    isConnected,
    lastMessage,
    error,
    sendMessage,
    connect,
    disconnect,
  };
}
