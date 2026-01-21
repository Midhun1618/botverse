import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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

interface CharacterSelectorProps {
  collapsed?: boolean;
}

export function CharacterSelector({ collapsed = false }: CharacterSelectorProps) {
  const { activeCharacter, setActiveCharacter } = useChat();
  const [isHovered, setIsHovered] = useState(false);
  const [pendingCharacter, setPendingCharacter] = useState<CharacterType | null>(null);

  const activeIndex = useMemo(
    () => CHARACTERS.findIndex(c => c.id === activeCharacter),
    [activeCharacter]
  );

  const handleCharacterClick = (characterId: CharacterType) => {
    if (characterId === activeCharacter) return;
    
    setPendingCharacter(characterId);
    
    // Delay theme transition for orbit animation to settle
    setTimeout(() => {
      setActiveCharacter(characterId);
      setPendingCharacter(null);
    }, 80);
  };

  // Calculate orbit positions for non-active characters
  const getOrbitPosition = (index: number, totalOthers: number, time: number) => {
    const angle = ((index / totalOthers) * 360 + time * 15) * (Math.PI / 180);
    const radius = 50;
    return {
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius,
    };
  };

  const otherCharacters = CHARACTERS.filter(c => c.id !== activeCharacter);

  if (collapsed) {
    return (
      <div className="flex flex-col items-center gap-2 py-4">
        {CHARACTERS.map((character) => {
          const Icon = iconMap[character.icon];
          const isActive = character.id === activeCharacter;
          
          return (
            <motion.button
              key={character.id}
              onClick={() => handleCharacterClick(character.id)}
              className={cn(
                'relative w-10 h-10 rounded-full flex items-center justify-center theme-transition',
                isActive
                  ? 'bg-primary text-primary-foreground character-glow-ring'
                  : 'bg-secondary text-secondary-foreground hover:bg-accent'
              )}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <Icon className="w-5 h-5" />
            </motion.button>
          );
        })}
      </div>
    );
  }

  return (
    <div
      className="relative flex flex-col items-center py-8"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Active character - always centered */}
      <div className="relative w-32 h-32 flex items-center justify-center">
        {CHARACTERS.map((character) => {
          const Icon = iconMap[character.icon];
          const isActive = character.id === activeCharacter;
          const isPending = character.id === pendingCharacter;
          const otherIndex = otherCharacters.findIndex(c => c.id === character.id);

          if (isActive) {
            return (
              <motion.div
                key={character.id}
                className="absolute"
                initial={false}
                animate={{ scale: 1, x: 0, y: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              >
                <motion.button
                  className={cn(
                    'relative w-16 h-16 rounded-full flex items-center justify-center',
                    'bg-primary text-primary-foreground character-glow-ring theme-transition'
                  )}
                  whileHover={{ scale: 1.05 }}
                  animate={{
                    boxShadow: [
                      '0 0 0 2px hsl(var(--character-glow) / 0.3), 0 0 20px hsl(var(--character-glow) / 0.4)',
                      '0 0 0 4px hsl(var(--character-glow) / 0.2), 0 0 30px hsl(var(--character-glow) / 0.5)',
                      '0 0 0 2px hsl(var(--character-glow) / 0.3), 0 0 20px hsl(var(--character-glow) / 0.4)',
                    ],
                  }}
                  transition={{
                    boxShadow: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
                  }}
                >
                  <Icon className="w-8 h-8" />
                </motion.button>
              </motion.div>
            );
          }

          // Calculate orbit position
          const orbitPos = isHovered
            ? getOrbitPosition(otherIndex, otherCharacters.length, Date.now() / 1000)
            : { x: 0, y: (otherIndex + 1) * 20 };

          return (
            <motion.div
              key={character.id}
              className="absolute"
              initial={false}
              animate={{
                x: isHovered ? orbitPos.x : 0,
                y: isHovered ? orbitPos.y : 0,
                scale: isHovered ? 1 : 0.7,
                opacity: isHovered ? 1 : 0,
              }}
              transition={{
                type: 'spring',
                stiffness: isHovered ? 100 : 200,
                damping: isHovered ? 15 : 20,
              }}
            >
              <motion.button
                onClick={() => handleCharacterClick(character.id)}
                className={cn(
                  'relative w-12 h-12 rounded-full flex items-center justify-center theme-transition',
                  'bg-secondary text-secondary-foreground hover:bg-accent',
                  isPending && 'ring-2 ring-primary'
                )}
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon className="w-6 h-6" />
                
                {/* Hover ring animation */}
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-primary/50"
                  initial={{ scale: 1, opacity: 0 }}
                  whileHover={{ scale: 1.2, opacity: 1 }}
                  transition={{ duration: 0.2 }}
                />
              </motion.button>
            </motion.div>
          );
        })}
      </div>

      {/* Active character label */}
      <motion.div
        className="mt-4 text-center"
        initial={false}
        animate={{ opacity: 1 }}
        key={activeCharacter}
      >
        <motion.h3
          className="text-lg font-semibold text-foreground"
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          {CHARACTERS.find(c => c.id === activeCharacter)?.name}
        </motion.h3>
        <motion.p
          className="text-sm text-muted-foreground mt-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2, delay: 0.1 }}
        >
          {CHARACTERS.find(c => c.id === activeCharacter)?.description}
        </motion.p>
      </motion.div>

      {/* Hint text */}
      <AnimatePresence>
        {!isHovered && (
          <motion.p
            className="absolute bottom-0 text-xs text-muted-foreground/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            Hover to see characters
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
