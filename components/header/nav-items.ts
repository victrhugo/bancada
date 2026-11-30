import {
  Home,
  Target,
  Trophy,
  Layers,
  ListChecks,
  Briefcase,
  Gamepad2,
  Map,
  Bot,
} from 'lucide-react';

export interface MainNavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
  /** Hidden in the desktop bar (the logo already links there); still shown in the mobile menu. */
  mobileOnly?: boolean;
}

export const mainNavigation: MainNavItem[] = [
  { label: 'Início', href: '/', icon: Home, mobileOnly: true },
  { label: 'Exercícios', href: '/exercises', icon: Target },
  { label: 'Quizzes', href: '/quizzes', icon: Trophy },
  { label: 'Flashcards', href: '/flashcards', icon: Layers },
  { label: 'Checklists', href: '/checklists', icon: ListChecks },
  { label: 'Entrevistas', href: '/interview-questions', icon: Briefcase },
  { label: 'Jogos', href: '/games', icon: Gamepad2 },
  { label: 'Roadmap', href: '/roadmap', icon: Map },
  { label: 'Tutor IA', href: '/tutor', icon: Bot },
];
