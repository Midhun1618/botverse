import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { CharacterType, ChatMessage, ChatState, CHARACTERS } from '@/types/character';

interface ChatContextType extends ChatState {
  sendMessage: (content: string) => Promise<void>;
  setActiveCharacter: (character: CharacterType) => void;
  clearChat: () => void;
  getActiveCharacter: () => typeof CHARACTERS[0];
}

const ChatContext = createContext<ChatContextType | null>(null);

const STORAGE_KEY = 'character-chat-history';
const API_URL = import.meta.env.VITE_CHAT_API_URL || '/api/chat';

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}

function loadMessagesFromStorage(): ChatMessage[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return parsed.map((msg: any) => ({
        ...msg,
        timestamp: new Date(msg.timestamp),
      }));
    }
  } catch (e) {
    console.error('Failed to load chat history:', e);
  }
  return [];
}

function saveMessagesToStorage(messages: ChatMessage[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
  } catch (e) {
    console.error('Failed to save chat history:', e);
  }
}

export function ChatProvider({ children }: { children: ReactNode }) {
  const [messages, setMessages] = useState<ChatMessage[]>(() => loadMessagesFromStorage());
  const [isTyping, setIsTyping] = useState(false);
  const [activeCharacter, setActiveCharacterState] = useState<CharacterType>('default');

  useEffect(() => {
    saveMessagesToStorage(messages);
  }, [messages]);

  useEffect(() => {
    const character = CHARACTERS.find(c => c.id === activeCharacter);
    
    CHARACTERS.forEach(c => {
      if (c.themeClass) {
        document.documentElement.classList.remove(c.themeClass);
      }
    });
    
    if (character?.themeClass) {
      document.documentElement.classList.add(character.themeClass);
    }
  }, [activeCharacter]);

  const sendMessage = useCallback(
    async (content: string) => {
      if (!content.trim() || isTyping) return;

      const userMessage: ChatMessage = {
        id: generateId(),
        role: "user",
        content: content.trim(),
        timestamp: new Date(),
        character: activeCharacter,
      };

      setMessages((prev) => [...prev, userMessage]);
      setIsTyping(true);

    try {
      const query = new URLSearchParams({
        character: activeCharacter,
        message: content.trim(),
      }).toString();

      const response = await fetch(`${API_URL}?${query}`, {
        method: "POST",
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();

      const assistantMessage: ChatMessage = {
        id: generateId(),
        role: "assistant",
        content: data.reply, // backend returns "reply"
        timestamp: new Date(),
        character: activeCharacter,
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error("Chat error:", error);

      const errorMessage: ChatMessage = {
        id: generateId(),
        role: "assistant",
        content: "I apologize, but I encountered an error. Please try again.",
        timestamp: new Date(),
        character: activeCharacter,
      };

      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }

    },
    [activeCharacter, isTyping]
  );


  const setActiveCharacter = useCallback((character: CharacterType) => {
    setActiveCharacterState(character);
  }, []);

  const clearChat = useCallback(() => {
    setMessages([]);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const getActiveCharacter = useCallback(() => {
    return CHARACTERS.find(c => c.id === activeCharacter) || CHARACTERS[0];
  }, [activeCharacter]);

  return (
    <ChatContext.Provider
      value={{
        messages,
        isTyping,
        activeCharacter,
        sendMessage,
        setActiveCharacter,
        clearChat,
        getActiveCharacter,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
}
