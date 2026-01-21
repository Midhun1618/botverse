import React from 'react';
import { motion } from 'framer-motion';
import { useChat } from '@/context/ChatContext';
import { cn } from '@/lib/utils';

export function AnimatedBackground() {
  const { getActiveCharacter } = useChat();
  const character = getActiveCharacter();

  return (
    <motion.div
      className={cn(
        'fixed inset-0 -z-10',
        'bg-background',
        character.backgroundClass
      )}
      initial={false}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      key={character.id}
    >
      {/* Additional animated elements based on character */}
      {character.id === 'robot' && <RobotEffects />}
      {character.id === 'harry' && <HarryEffects />}
      {character.id === 'professor' && <ProfessorEffects />}
    </motion.div>
  );
}

function RobotEffects() {
  return (
    <>
      {/* Data streams */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-px bg-gradient-to-b from-transparent via-primary/30 to-transparent"
            style={{
              left: `${15 + i * 20}%`,
              height: '100%',
            }}
            animate={{
              opacity: [0, 0.5, 0],
              y: ['-100%', '100%'],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.8,
              ease: 'linear',
            }}
          />
        ))}
      </div>
      
      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(hsl(var(--primary)) 1px, transparent 1px),
            linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}
      />
    </>
  );
}

function HarryEffects() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Floating orbs */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full blur-xl"
          style={{
            width: `${100 + i * 50}px`,
            height: `${100 + i * 50}px`,
            background: `radial-gradient(circle, hsl(${280 + i * 20} 80% 50% / 0.15), transparent)`,
            left: `${10 + i * 15}%`,
            top: `${20 + (i % 3) * 25}%`,
          }}
          animate={{
            x: [0, 30, -20, 0],
            y: [0, -40, 20, 0],
            scale: [1, 1.1, 0.9, 1],
          }}
          transition={{
            duration: 8 + i * 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

function ProfessorEffects() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Subtle particle field */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-primary/30"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            opacity: [0, 0.6, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 3,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}
