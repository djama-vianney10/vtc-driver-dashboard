// src/types/chat.ts

/**
 * Types relatifs au chat et à la communication
 */

export type MessageType = 'text' | 'image' | 'file' | 'system';

export type ChatParticipantRole = 'driver' | 'support' | 'admin' | 'ai';

export interface ChatMessage {
  id: string;
  conversationId: string;
  senderId: string;
  senderName: string;
  senderRole: ChatParticipantRole;
  type: MessageType;
  content: string;
  attachments?: ChatAttachment[];
  createdAt: Date;
  readAt?: Date;
  editedAt?: Date;
}

export interface ChatAttachment {
  id: string;
  type: 'image' | 'document' | 'audio';
  url: string;
  name: string;
  size: number; // en bytes
}

export interface Conversation {
  id: string;
  participants: ChatParticipant[];
  lastMessage?: ChatMessage;
  unreadCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ChatParticipant {
  id: string;
  name: string;
  role: ChatParticipantRole;
  avatar?: string;
  online: boolean;
  lastSeen?: Date;
}

export interface TypingIndicator {
  conversationId: string;
  userId: string;
  userName: string;
  isTyping: boolean;
}