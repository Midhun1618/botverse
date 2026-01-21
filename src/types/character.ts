export type CharacterType = 'default' | 'robot' | 'teacher' | 'harry' | 'professor';

export interface Character {
  id: CharacterType;
  name: string;
  icon: string;
  description: string;
  themeClass: string;
  backgroundClass: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  character: CharacterType;
}

export interface ChatState {
  messages: ChatMessage[];
  isTyping: boolean;
  activeCharacter: CharacterType;
}

export const CHARACTERS: Character[] = [
  {
    id: 'default',
    name: 'Default',
    icon: 'Circle',
    description: 'Clean and minimal assistant',
    themeClass: '',
    backgroundClass: 'breathing-gradient',
  },
  {
    id: 'robot',
    name: 'Robot',
    icon: 'Bot',
    description: 'Neon cyberpunk BIOS interface',
    themeClass: 'theme-robot',
    backgroundClass: 'scanlines',
  },
  {
    id: 'teacher',
    name: 'Teacher',
    icon: 'GraduationCap',
    description: 'Calm and reassuring mentor',
    themeClass: 'theme-teacher',
    backgroundClass: 'breathing-gradient',
  },
  {
    id: 'harry',
    name: 'Harry',
    icon: 'Sparkles',
    description: 'Energetic and playful companion',
    themeClass: 'theme-harry',
    backgroundClass: 'energy-flow',
  },
  {
    id: 'professor',
    name: 'Professor',
    icon: 'Brain',
    description: 'Wise and deliberate intelligence',
    themeClass: 'theme-professor',
    backgroundClass: 'pulsating-core',
  },
];
