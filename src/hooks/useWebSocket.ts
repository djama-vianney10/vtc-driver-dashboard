// src/hooks/useWebSocket.ts

import { useEffect, useState, useCallback, useRef } from 'react';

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

/**
 * Hook personnalisé pour la gestion WebSocket (temps réel simulé)
 * En production, se connecterait à un vrai serveur Socket.io
 */
export function useWebSocket(url: string, options: UseWebSocketOptions = {}) {
  const [isConnected, setIsConnected] = useState(false);
  const [lastMessage, setLastMessage] = useState<WebSocketMessage | null>(null);
  const [error, setError] = useState<Error | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const {
    onMessage,
    onConnect,
    onDisconnect,
    reconnect = true,
    reconnectInterval = 5000,
  } = options;

  // Simuler la connexion
  const connect = useCallback(() => {
    console.log('[WebSocket] 🔌 Connecting to:', url);
    
    // Simulation de connexion après un court délai
    setTimeout(() => {
      setIsConnected(true);
      setError(null);
      console.log('[WebSocket] ✅ Connected');
      onConnect?.();

      // Démarrer la simulation de messages entrants
      startMessageSimulation();
    }, 1000);
  }, [url, onConnect]);

  // Simuler la déconnexion
  const disconnect = useCallback(() => {
    console.log('[WebSocket] 🔌 Disconnecting...');
    setIsConnected(false);
    stopMessageSimulation();
    onDisconnect?.();
  }, [onDisconnect]);

  // Envoyer un message (simulation)
  const sendMessage = useCallback((type: string, data: any) => {
    if (!isConnected) {
      console.warn('[WebSocket] ⚠️ Not connected, message not sent');
      return;
    }

    console.log('[WebSocket] 📤 Sending:', { type, data });
    
    // Simuler une réponse du serveur après un délai
    setTimeout(() => {
      const response: WebSocketMessage = {
        type: `${type}_response`,
        data: { ...data, status: 'received' },
        timestamp: new Date(),
      };
      handleIncomingMessage(response);
    }, 500);
  }, [isConnected]);

  // Gérer les messages entrants
  const handleIncomingMessage = useCallback((message: WebSocketMessage) => {
    console.log('[WebSocket] 📥 Message received:', message);
    setLastMessage(message);
    onMessage?.(message);
  }, [onMessage]);

  // Simuler des messages entrants périodiques
  const startMessageSimulation = useCallback(() => {
    // Simuler un nouveau message toutes les 30 secondes
    intervalRef.current = setInterval(() => {
      const messageTypes = [
        { type: 'new_ride', data: { rideId: `ride_${Date.now()}`, distance: Math.random() * 10 } },
        { type: 'ride_update', data: { rideId: 'ride_123', status: 'completed' } },
        { type: 'payment_update', data: { amount: Math.floor(Math.random() * 5000 + 1000) } },
        { type: 'notification', data: { title: 'Nouveau message', message: 'Vous avez reçu un message' } },
      ];

      const randomMessage = messageTypes[Math.floor(Math.random() * messageTypes.length)];
      
      if (randomMessage) {
        const message: WebSocketMessage = {
          type: randomMessage.type,
          data: randomMessage.data,
          timestamp: new Date(),
        };
        handleIncomingMessage(message);
      }
    }, 30000); // Toutes les 30 secondes
  }, [handleIncomingMessage]);

  const stopMessageSimulation = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  // Connexion automatique au montage
  useEffect(() => {
    connect();

    return () => {
      disconnect();
      stopMessageSimulation();
    };
  }, []);

  // Gestion de la reconnexion automatique
  useEffect(() => {
    if (!isConnected && reconnect && !error) {
      console.log(`[WebSocket] 🔄 Reconnecting in ${reconnectInterval}ms...`);
      const timer = setTimeout(() => {
        connect();
      }, reconnectInterval);

      return () => clearTimeout(timer);
    }
  }, [isConnected, reconnect, reconnectInterval, error, connect]);

  return {
    isConnected,
    lastMessage,
    error,
    sendMessage,
    connect,
    disconnect,
  };
}