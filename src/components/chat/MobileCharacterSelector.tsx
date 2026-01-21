import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Bot, GraduationCap, Sparkles, Brain, Circle } from 'lucide-react';
import { CharacterType, CHARACTERS } from '@/types/character';
import { useChat } from '@/context/ChatContext';
import { cn } from '@/lib/utils';

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  Circle,
  Bot,
  GraduationCap,
  Sparkles,
  Brain,
};

export function MobileCharacterSelector() {
  const { activeCharacter, setActiveCharacter } = useChat();
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleCharacterClick = (characterId: CharacterType) => {
    setActiveCharacter(characterId);
  };

  return (
    <div className="w-full py-3 px-4 border-b border-border/50 bg-background/80 backdrop-blur-sm">
      <div
        ref={scrollRef}
        className="flex gap-3 overflow-x-auto scrollbar-hide pb-1"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {CHARACTERS.map((character) => {
          const Icon = iconMap[character.icon];
          const isActive = character.id === activeCharacter;

          return (
            <motion.button
              key={character.id}
              onClick={() => handleCharacterClick(character.id)}
              className={cn(
                'flex items-center gap-2 px-4 py-2 rounded-full shrink-0 theme-transition',
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-secondary-foreground'
              )}
              whileTap={{ scale: 0.95 }}
              animate={isActive ? { y: -2 } : { y: 0 }}
            >
              <Icon className="w-4 h-4" />
              <span className="text-sm font-medium">{character.name}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
