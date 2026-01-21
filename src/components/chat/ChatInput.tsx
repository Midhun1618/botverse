import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, Trash2 } from 'lucide-react';
import { useChat } from '@/context/ChatContext';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function ChatInput() {
  const [input, setInput] = useState('');
  const { sendMessage, clearChat, isTyping, messages } = useChat();
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 150)}px`;
    }
  }, [input]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;

    const message = input;
    setInput('');
    await sendMessage(message);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="px-4 md:px-6 py-4 border-t border-border/50 backdrop-blur-sm bg-background/80">
      <form onSubmit={handleSubmit} className="flex gap-3 items-end">
        {/* Clear chat button */}
        {messages.length > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
          >
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={clearChat}
              className="shrink-0 text-muted-foreground hover:text-destructive"
              title="Clear chat"
            >
              <Trash2 className="w-5 h-5" />
            </Button>
          </motion.div>
        )}

        {/* Input area */}
        <div className="flex-1 relative">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your message..."
            disabled={isTyping}
            className={cn(
              'w-full resize-none rounded-xl px-4 py-3 pr-12',
              'bg-secondary text-foreground placeholder:text-muted-foreground',
              'border border-border/50 focus:border-primary/50',
              'focus:outline-none focus:ring-2 focus:ring-primary/20',
              'transition-all duration-200',
              'min-h-[48px] max-h-[150px]',
              'theme-transition'
            )}
            rows={1}
          />
        </div>

        {/* Send button */}
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button
            type="submit"
            size="icon"
            disabled={!input.trim() || isTyping}
            className={cn(
              'shrink-0 w-12 h-12 rounded-xl theme-transition',
              'bg-primary hover:bg-primary/90'
            )}
          >
            <Send className="w-5 h-5" />
          </Button>
        </motion.div>
      </form>

      <p className="text-[10px] text-muted-foreground/60 mt-2 text-center">
        Press Enter to send, Shift+Enter for new line
      </p>
    </div>
  );
}
