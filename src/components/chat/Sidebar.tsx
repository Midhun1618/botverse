import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PanelLeftClose, PanelLeft, Settings, HelpCircle } from 'lucide-react';
import { CharacterSelector } from './CharacterSelector';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  return (
    <motion.aside
      className={cn(
        'h-full flex flex-col',
        'bg-sidebar border-r border-sidebar-border',
        'theme-transition'
      )}
      initial={false}
      animate={{
        width: collapsed ? 64 : 280,
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-4 border-b border-sidebar-border">
        <AnimatePresence mode="wait">
          {!collapsed && (
            <motion.h1
              className="text-lg font-semibold text-sidebar-foreground"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.15 }}
            >
              Bot Verse
            </motion.h1>
          )}
        </AnimatePresence>
        
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggle}
          className="shrink-0 text-sidebar-foreground hover:bg-sidebar-accent"
        >
          {collapsed ? (
            <PanelLeft className="w-5 h-5" />
          ) : (
            <PanelLeftClose className="w-5 h-5" />
          )}
        </Button>
      </div>

      {/* Character Selector */}
      <div className="flex-1 overflow-hidden">
        <CharacterSelector collapsed={collapsed} />
      </div>

      {/* Footer actions */}
      <div className={cn(
        'border-t border-sidebar-border p-3',
        collapsed ? 'flex flex-col items-center gap-2' : 'flex gap-2'
      )}>
        <Button
          variant="ghost"
          size={collapsed ? 'icon' : 'sm'}
          className="text-sidebar-foreground hover:bg-sidebar-accent"
        >
          <Settings className="w-4 h-4" />
          {!collapsed && <span className="ml-2">Settings</span>}
        </Button>
        
        <Button
          variant="ghost"
          size={collapsed ? 'icon' : 'sm'}
          className="text-sidebar-foreground hover:bg-sidebar-accent"
        >
          <HelpCircle className="w-4 h-4" />
          {!collapsed && <span className="ml-2">Help</span>}
        </Button>
      </div>
    </motion.aside>
  );
}
