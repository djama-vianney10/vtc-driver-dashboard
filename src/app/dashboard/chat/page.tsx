// src/app/dashboard/chat/page.tsx

"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  MessageSquare,
  Send,
  Search,
  Phone,
  Video,
  MoreVertical,
  ArrowLeft,
  Paperclip,
  Smile,
  Check,
  CheckCheck,
  User,
  Shield,
  Headphones,
} from "lucide-react";
import {
  MOCK_CONVERSATIONS,
  MOCK_MESSAGES,
  simulateSupportResponse,
} from "@/services/mock/chat.mock";
import { useWebSocket } from "@/hooks/useWebSocket";
import { Conversation, ChatMessage, ChatParticipantRole } from "@/types";
import { getTimeAgo, generateId } from "@/lib/utils";
import { cn } from "@/lib/utils";

export default function ChatPage() {
  const [conversations, setConversations] = useState<Conversation[]>(MOCK_CONVERSATIONS);
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [showMobileChat, setShowMobileChat] = useState(false);

  // WebSocket simulation
  const { isConnected } = useWebSocket("wss://api.vtc.com/chat", {
    onMessage: (message) => {
      console.log("New message received:", message);
    },
  });

  // Charger les messages de la conversation sélectionnée
  useEffect(() => {
    if (selectedConversation) {
      const conversationMessages = MOCK_MESSAGES[selectedConversation.id] || [];
      setMessages(conversationMessages);
      
      // Marquer comme lu
      setConversations((prev) =>
        prev.map((conv) =>
          conv.id === selectedConversation.id
            ? { ...conv, unreadCount: 0 }
            : conv
        )
      );
    }
  }, [selectedConversation]);

  // Scroll automatique vers le bas
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const filteredConversations = useMemo(() => {
    if (!searchTerm) return conversations;
    return conversations.filter((conv) =>
      conv.participants.some((p) =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
    );
  }, [conversations, searchTerm]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || !selectedConversation) return;

    const newMessage: ChatMessage = {
      id: generateId(),
      conversationId: selectedConversation.id,
      senderId: "driver_1",
      senderName: "Vous",
      senderRole: "driver",
      type: "text",
      content: inputMessage,
      createdAt: new Date(),
    };

    setMessages((prev) => [...prev, newMessage]);
    setInputMessage("");

    // Simuler une réponse du support
    const otherParticipant = selectedConversation.participants.find(
      (p) => p.role !== "driver"
    );
    
    if (otherParticipant?.role === "support") {
      setIsTyping(true);
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const responseContent = simulateSupportResponse(inputMessage);
      const responseMessage: ChatMessage = {
        id: generateId(),
        conversationId: selectedConversation.id,
        senderId: otherParticipant.id,
        senderName: otherParticipant.name,
        senderRole: otherParticipant.role,
        type: "text",
        content: responseContent,
        createdAt: new Date(),
      };

      setMessages((prev) => [...prev, responseMessage]);
      setIsTyping(false);

      // Mettre à jour le lastMessage de la conversation
      setConversations((prev) =>
        prev.map((conv) =>
          conv.id === selectedConversation.id
            ? { ...conv, lastMessage: responseMessage, updatedAt: new Date() }
            : conv
        )
      );
    }
  };

  const selectConversation = (conv: Conversation) => {
    setSelectedConversation(conv);
    setShowMobileChat(true);
  };

  const backToList = () => {
    setShowMobileChat(false);
    setSelectedConversation(null);
  };

  const getRoleIcon = (role: ChatParticipantRole) => {
    switch (role) {
      case "support":
        return <Headphones size={16} className="text-blue-600" />;
      case "admin":
        return <Shield size={16} className="text-purple-600" />;
      case "ai":
        return <MessageSquare size={16} className="text-green-600" />;
      default:
        return <User size={16} className="text-gray-600" />;
    }
  };

  const getParticipantAvatar = (role: ChatParticipantRole, name: string) => {
    const colors = {
      driver: "from-blue-500 to-cyan-500",
      support: "from-green-500 to-emerald-500",
      admin: "from-purple-500 to-pink-500",
      ai: "from-orange-500 to-red-500",
    };

    return (
      <div
        className={cn(
          "w-10 h-10 rounded-full bg-gradient-to-br flex items-center justify-center text-white font-semibold text-sm",
          colors[role]
        )}
      >
        {name.substring(0, 2).toUpperCase()}
      </div>
    );
  };

  return (
    <div className="h-[calc(100vh-4rem)] p-4 sm:p-6 lg:p-8">
      <Card className="h-full flex flex-col lg:flex-row overflow-hidden">
        {/* Liste des conversations - Cachée sur mobile quand un chat est ouvert */}
        <div
          className={cn(
            "w-full lg:w-80 border-r border-gray-200 dark:border-gray-800 flex flex-col",
            showMobileChat && "hidden lg:flex"
          )}
        >
          {/* Header */}
          <div className="p-4 border-b border-gray-200 dark:border-gray-800">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                Messages
              </h2>
              <div className="flex items-center gap-2">
                <div
                  className={cn(
                    "w-2 h-2 rounded-full",
                    isConnected ? "bg-green-500" : "bg-red-500"
                  )}
                />
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {isConnected ? "En ligne" : "Hors ligne"}
                </span>
              </div>
            </div>

            {/* Search */}
            <div className="relative">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                size={18}
              />
              <input
                type="text"
                placeholder="Rechercher..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              />
            </div>
          </div>

          {/* Liste des conversations */}
          <div className="flex-1 overflow-y-auto">
            {filteredConversations.length === 0 ? (
              <div className="p-8 text-center">
                <MessageSquare className="mx-auto mb-4 text-gray-400" size={40} />
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Aucune conversation trouvée
                </p>
              </div>
            ) : (
              filteredConversations.map((conv) => {
                const otherParticipant = conv.participants.find(
                  (p) => p.role !== "driver"
                );
                if (!otherParticipant) return null;

                return (
                  <button
                    key={conv.id}
                    onClick={() => selectConversation(conv)}
                    className={cn(
                      "w-full p-4 flex items-start gap-3 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors border-b border-gray-100 dark:border-gray-800",
                      selectedConversation?.id === conv.id &&
                        "bg-blue-50 dark:bg-blue-900/20"
                    )}
                  >
                    <div className="relative">
                      {getParticipantAvatar(otherParticipant.role, otherParticipant.name)}
                      {otherParticipant.online && (
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white dark:border-gray-900 rounded-full" />
                      )}
                    </div>

                    <div className="flex-1 min-w-0 text-left">
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-gray-900 dark:text-white text-sm">
                            {otherParticipant.name}
                          </span>
                          {getRoleIcon(otherParticipant.role)}
                        </div>
                        {conv.lastMessage && (
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            {getTimeAgo(conv.lastMessage.createdAt)}
                          </span>
                        )}
                      </div>

                      {conv.lastMessage && (
                        <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
                          {conv.lastMessage.senderRole === "driver" && "Vous: "}
                          {conv.lastMessage.content}
                        </p>
                      )}

                      {conv.unreadCount > 0 && (
                        <div className="mt-2">
                          <span className="inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-blue-600 rounded-full">
                            {conv.unreadCount}
                          </span>
                        </div>
                      )}
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Zone de chat - Affichée en plein écran sur mobile */}
        <div
          className={cn(
            "flex-1 flex flex-col",
            !showMobileChat && selectedConversation && "hidden lg:flex",
            showMobileChat && "flex"
          )}
        >
          {selectedConversation ? (
            <>
              {/* Header du chat */}
              <div className="p-4 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={backToList}
                    className="lg:hidden p-2"
                  >
                    <ArrowLeft size={20} />
                  </Button>

                  {(() => {
                    const otherParticipant = selectedConversation.participants.find(
                      (p) => p.role !== "driver"
                    );
                    if (!otherParticipant) return null;

                    return (
                      <>
                        <div className="relative">
                          {getParticipantAvatar(otherParticipant.role, otherParticipant.name)}
                          {otherParticipant.online && (
                            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white dark:border-gray-900 rounded-full" />
                          )}
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white text-sm sm:text-base">
                            {otherParticipant.name}
                          </h3>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {otherParticipant.online
                              ? "En ligne"
                              : otherParticipant.lastSeen
                              ? `Vu ${getTimeAgo(otherParticipant.lastSeen)}`
                              : "Hors ligne"}
                          </p>
                        </div>
                      </>
                    );
                  })()}
                </div>

                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm" className="hidden sm:flex">
                    <Phone size={18} />
                  </Button>
                  <Button variant="ghost" size="sm" className="hidden sm:flex">
                    <Video size={18} />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <MoreVertical size={18} />
                  </Button>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-gray-900">
                {messages.map((msg) => {
                  const isOwn = msg.senderRole === "driver";

                  return (
                    <div
                      key={msg.id}
                      className={cn(
                        "flex items-end gap-2",
                        isOwn ? "justify-end" : "justify-start"
                      )}
                    >
                      {!isOwn && (
                        <div className="flex-shrink-0 w-8 h-8">
                          {getParticipantAvatar(msg.senderRole, msg.senderName)}
                        </div>
                      )}

                      <div
                        className={cn(
                          "max-w-[75%] sm:max-w-[60%] rounded-lg px-4 py-2",
                          isOwn
                            ? "bg-blue-600 text-white"
                            : "bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700"
                        )}
                      >
                        {!isOwn && (
                          <p className="text-xs font-semibold mb-1 opacity-70">
                            {msg.senderName}
                          </p>
                        )}
                        <p className="text-sm break-words">{msg.content}</p>
                        <div
                          className={cn(
                            "flex items-center justify-end gap-1 mt-1",
                            isOwn ? "text-blue-100" : "text-gray-500"
                          )}
                        >
                          <span className="text-xs">
                            {msg.createdAt.toLocaleTimeString("fr-FR", {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </span>
                          {isOwn && (
                            msg.readAt ? (
                              <CheckCheck size={14} className="text-blue-300" />
                            ) : (
                              <Check size={14} />
                            )
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}

                {isTyping && (
                  <div className="flex items-end gap-2">
                    <div className="w-8 h-8">
                      {(() => {
                        const otherParticipant = selectedConversation.participants.find(
                          (p) => p.role !== "driver"
                        );
                        return otherParticipant
                          ? getParticipantAvatar(otherParticipant.role, otherParticipant.name)
                          : null;
                      })()}
                    </div>
                    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-3">
                      <div className="flex gap-1">
                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100" />
                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200" />
                      </div>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <div className="p-4 bg-white dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800">
                <div className="flex items-end gap-2">
                  <Button variant="ghost" size="sm" className="hidden sm:flex">
                    <Paperclip size={20} />
                  </Button>
                  <Button variant="ghost" size="sm" className="hidden sm:flex">
                    <Smile size={20} />
                  </Button>

                  <textarea
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        handleSendMessage();
                      }
                    }}
                    placeholder="Écrivez votre message..."
                    rows={1}
                    className="flex-1 px-4 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white resize-none"
                  />

                  <Button
                    onClick={handleSendMessage}
                    disabled={!inputMessage.trim()}
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    <Send size={18} />
                  </Button>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                  Appuyez sur Entrée pour envoyer, Shift+Entrée pour une nouvelle ligne
                </p>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
              <MessageSquare className="mb-4 text-gray-400" size={64} />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Sélectionnez une conversation
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Choisissez une conversation pour commencer à discuter
              </p>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}