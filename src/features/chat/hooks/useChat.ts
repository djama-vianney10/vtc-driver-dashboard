// src/features/chat/hooks/useChat.ts

import { useState, useEffect, useCallback } from 'react';
import { ChatMessage, Conversation } from '@/types';
import { MOCK_CONVERSATIONS, MOCK_MESSAGES, generateMockMessage, simulateSupportResponse } from '@/services/mock/chat.mock';
import { generateId } from '@/lib/utils';

/**
 * Hook personnalisé pour la gestion du chat
 */
export function useChat() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [messages, setMessages] = useState<Record<string, ChatMessage[]>>({});
  const [loading, setLoading] = useState(true);
  const [activeConversation, setActiveConversation] = useState<string | null>(null);
  const [typing, setTyping] = useState<Record<string, boolean>>({});

  // Charger les conversations
  useEffect(() => {
    loadConversations();
  }, []);

  const loadConversations = async () => {
    try {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 500));
      setConversations(MOCK_CONVERSATIONS);
      setMessages(MOCK_MESSAGES);
    } catch (error) {
      console.error('[useChat] Error loading conversations:', error);
    } finally {
      setLoading(false);
    }
  };

  // Obtenir les messages d'une conversation
  const getMessages = useCallback((conversationId: string): ChatMessage[] => {
    return messages[conversationId] || [];
  }, [messages]);

  // Envoyer un message
  const sendMessage = useCallback(async (conversationId: string, content: string) => {
    if (!content.trim()) return;

    console.log('[useChat] 📤 Sending message:', { conversationId, content });

    // Créer le message de l'utilisateur
    const userMessage: ChatMessage = {
      id: generateId(),
      conversationId,
      senderId: 'driver_1',
      senderName: 'Vous',
      senderRole: 'driver',
      type: 'text',
      content: content.trim(),
      createdAt: new Date(),
    };

    // Ajouter immédiatement le message de l'utilisateur
    setMessages(prev => ({
      ...prev,
      [conversationId]: [...(prev[conversationId] || []), userMessage],
    }));

    // Mettre à jour la conversation
    setConversations(prev => prev.map(conv => 
      conv.id === conversationId 
        ? { ...conv, lastMessage: userMessage, updatedAt: new Date() }
        : conv
    ));

    // Simuler l'indicateur "en train d'écrire"
    setTyping(prev => ({ ...prev, [conversationId]: true }));

    // Simuler une réponse du support après un délai
    setTimeout(() => {
      setTyping(prev => ({ ...prev, [conversationId]: false }));

      const responseContent = simulateSupportResponse(content);
      const responseMessage: ChatMessage = {
        id: generateId(),
        conversationId,
        senderId: 'support_1',
        senderName: 'Support VTC',
        senderRole: 'support',
        type: 'text',
        content: responseContent,
        createdAt: new Date(),
      };

      setMessages(prev => ({
        ...prev,
        [conversationId]: [...(prev[conversationId] || []), responseMessage],
      }));

      setConversations(prev => prev.map(conv => 
        conv.id === conversationId 
          ? { ...conv, lastMessage: responseMessage, updatedAt: new Date() }
          : conv
      ));
    }, 1500 + Math.random() * 1000);
  }, [messages]);

  // Marquer une conversation comme lue
  const markAsRead = useCallback((conversationId: string) => {
    setConversations(prev => prev.map(conv =>
      conv.id === conversationId
        ? { ...conv, unreadCount: 0 }
        : conv
    ));
  }, []);

  // Créer une nouvelle conversation
  const createConversation = useCallback(async (participantId: string, participantName: string) => {
    const newConversation: Conversation = {
      id: generateId(),
      participants: [
        {
          id: 'driver_1',
          name: 'Vous',
          role: 'driver',
          online: true,
        },
        {
          id: participantId,
          name: participantName,
          role: 'support',
          online: true,
        },
      ],
      unreadCount: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    setConversations(prev => [newConversation, ...prev]);
    setMessages(prev => ({ ...prev, [newConversation.id]: [] }));
    
    return newConversation.id;
  }, []);

  // Obtenir le nombre total de messages non lus
  const getTotalUnread = useCallback((): number => {
    return conversations.reduce((sum, conv) => sum + conv.unreadCount, 0);
  }, [conversations]);

  return {
    conversations,
    messages: getMessages(activeConversation || ''),
    loading,
    activeConversation,
    typing: typing[activeConversation || ''] || false,
    setActiveConversation,
    sendMessage,
    markAsRead,
    createConversation,
    getTotalUnread,
    getMessages,
  };
}