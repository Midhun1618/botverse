import React, { useState } from 'react';
import { ChatProvider } from '@/context/ChatContext';
import { Sidebar } from '@/components/chat/Sidebar';
import { ChatArea } from '@/components/chat/ChatArea';
import { ChatInput } from '@/components/chat/ChatInput';
import { AnimatedBackground } from '@/components/chat/AnimatedBackground';
import { MobileCharacterSelector } from '@/components/chat/MobileCharacterSelector';
import { useIsMobile } from '@/hooks/use-mobile';
import { cn } from '@/lib/utils';

function ChatInterface() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const isMobile = useIsMobile();

  return (
    <div className="flex h-screen w-full overflow-hidden">
      {/* Animated background */}
      <AnimatedBackground />

      {/* Sidebar - hidden on mobile */}
      {!isMobile && (
        <Sidebar
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        />
      )}

      {/* Main content area */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Mobile character selector */}
        {isMobile && <MobileCharacterSelector />}

        {/* Chat area */}
        <div className="flex-1 overflow-hidden">
          <ChatArea />
        </div>

        {/* Input section */}
        <ChatInput />
      </main>
    </div>
  );
}

const Index = () => {
  return (
    <ChatProvider>
      <ChatInterface />
    </ChatProvider>
  );
};

export default Index;
