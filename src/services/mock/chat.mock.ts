// src/services/mock/chat.mock.ts

import { ChatMessage, Conversation } from '@/types';
import { generateId } from '@/lib/utils';

/**
 * Service de données mock pour le chat
 */

const SUPPORT_RESPONSES = [
  "Bonjour ! Comment puis-je vous aider aujourd'hui ?",
  "Je vérifie votre demande, un instant s'il vous plaît.",
  "Merci pour votre message. Je traite votre demande.",
  "C'est noté ! Je vous reviens dans quelques instants.",
  "Avez-vous d'autres questions ?",
  "Je suis là pour vous aider avec vos courses et paiements.",
  "Votre demande a été transmise à l'équipe technique.",
  "Merci de votre patience. Nous traitons votre demande.",
];

export const MOCK_CONVERSATIONS: Conversation[] = [
  {
    id: 'conv_support_1',
    participants: [
      {
        id: 'driver_1',
        name: 'Vous',
        role: 'driver',
        online: true,
      },
      {
        id: 'support_1',
        name: 'Support VTC',
        role: 'support',
        avatar: '/avatars/support.png',
        online: true,
      },
    ],
    lastMessage: {
      id: generateId(),
      conversationId: 'conv_support_1',
      senderId: 'support_1',
      senderName: 'Support VTC',
      senderRole: 'support',
      type: 'text',
      content: 'Bonjour ! Comment puis-je vous aider ?',
      createdAt: new Date(Date.now() - 5 * 60 * 1000),
    },
    unreadCount: 1,
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 5 * 60 * 1000),
  },
  {
    id: 'conv_admin_1',
    participants: [
      {
        id: 'driver_1',
        name: 'Vous',
        role: 'driver',
        online: true,
      },
      {
        id: 'admin_1',
        name: 'Administration',
        role: 'admin',
        avatar: '/avatars/admin.png',
        online: false,
        lastSeen: new Date(Date.now() - 2 * 60 * 60 * 1000),
      },
    ],
    lastMessage: {
      id: generateId(),
      conversationId: 'conv_admin_1',
      senderId: 'driver_1',
      senderName: 'Vous',
      senderRole: 'driver',
      type: 'text',
      content: 'Merci pour votre réponse',
      createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000),
    },
    unreadCount: 0,
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 3 * 60 * 60 * 1000),
  },
];

export const MOCK_MESSAGES: Record<string, ChatMessage[]> = {
  conv_support_1: [
    {
      id: generateId(),
      conversationId: 'conv_support_1',
      senderId: 'support_1',
      senderName: 'Support VTC',
      senderRole: 'support',
      type: 'text',
      content: 'Bonjour ! Bienvenue sur le support VTC. Comment puis-je vous aider ?',
      createdAt: new Date(Date.now() - 30 * 60 * 1000),
    },
    {
      id: generateId(),
      conversationId: 'conv_support_1',
      senderId: 'driver_1',
      senderName: 'Vous',
      senderRole: 'driver',
      type: 'text',
      content: "Bonjour, j'ai une question sur mes paiements",
      createdAt: new Date(Date.now() - 25 * 60 * 1000),
    },
    {
      id: generateId(),
      conversationId: 'conv_support_1',
      senderId: 'support_1',
      senderName: 'Support VTC',
      senderRole: 'support',
      type: 'text',
      content: 'Bien sûr ! Quelle est votre question concernant les paiements ?',
      createdAt: new Date(Date.now() - 20 * 60 * 1000),
    },
    {
      id: generateId(),
      conversationId: 'conv_support_1',
      senderId: 'driver_1',
      senderName: 'Vous',
      senderRole: 'driver',
      type: 'text',
      content: 'Quand vais-je recevoir mon paiement de la semaine dernière ?',
      createdAt: new Date(Date.now() - 15 * 60 * 1000),
    },
    {
      id: generateId(),
      conversationId: 'conv_support_1',
      senderId: 'support_1',
      senderName: 'Support VTC',
      senderRole: 'support',
      type: 'text',
      content: 'Les paiements sont traités tous les lundis. Vous devriez recevoir votre paiement dans les 24-48h. Vérifiez votre espace "Recettes" pour plus de détails.',
      createdAt: new Date(Date.now() - 10 * 60 * 1000),
    },
    {
      id: generateId(),
      conversationId: 'conv_support_1',
      senderId: 'driver_1',
      senderName: 'Vous',
      senderRole: 'driver',
      type: 'text',
      content: 'Parfait, merci pour votre aide !',
      createdAt: new Date(Date.now() - 5 * 60 * 1000),
    },
  ],
  conv_admin_1: [
    {
      id: generateId(),
      conversationId: 'conv_admin_1',
      senderId: 'admin_1',
      senderName: 'Administration',
      senderRole: 'admin',
      type: 'text',
      content: 'Bonjour, nous avons mis à jour les conditions de service.',
      createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
    },
    {
      id: generateId(),
      conversationId: 'conv_admin_1',
      senderId: 'driver_1',
      senderName: 'Vous',
      senderRole: 'driver',
      type: 'text',
      content: 'Merci pour votre réponse',
      createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000),
    },
  ],
};

export function generateMockMessage(conversationId: string, from: 'driver' | 'support' | 'admin'): ChatMessage {
  const isDriver = from === 'driver';
  
  return {
    id: generateId(),
    conversationId,
    senderId: isDriver ? 'driver_1' : `${from}_1`,
    senderName: isDriver ? 'Vous' : (from === 'support' ? 'Support VTC' : 'Administration'),
    senderRole: from,
    type: 'text',
    content: isDriver ? '' : SUPPORT_RESPONSES[Math.floor(Math.random() * SUPPORT_RESPONSES.length)]!,
    createdAt: new Date(),
  };
}

export function simulateSupportResponse(userMessage: string): string {
  const lowerMessage = userMessage.toLowerCase();
  
  if (lowerMessage.includes('paiement') || lowerMessage.includes('recevoir') || lowerMessage.includes('wave')) {
    return "Les paiements sont traités tous les lundis. Vous pouvez également utiliser le bouton 'Payer propriétaire' dans votre espace Recettes pour effectuer des paiements directs.";
  }
  
  if (lowerMessage.includes('course') || lowerMessage.includes('ride')) {
    return "Pour voir vos courses, rendez-vous dans l'onglet 'Courses'. Vous y trouverez l'historique complet et les courses en cours.";
  }
  
  if (lowerMessage.includes('aide') || lowerMessage.includes('help') || lowerMessage.includes('support')) {
    return "Je suis là pour vous aider ! Vous pouvez me poser des questions sur vos paiements, vos courses, ou tout autre sujet lié à votre activité VTC.";
  }
  
  if (lowerMessage.includes('problème') || lowerMessage.includes('erreur') || lowerMessage.includes('bug')) {
    return "Je comprends votre préoccupation. Pouvez-vous me donner plus de détails sur le problème rencontré ? Notre équipe technique interviendra rapidement.";
  }
  
  return SUPPORT_RESPONSES[Math.floor(Math.random() * SUPPORT_RESPONSES.length)]!;
}