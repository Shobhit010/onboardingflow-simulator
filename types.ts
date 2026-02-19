
export type ScreenType = 'welcome' | 'feature' | 'permission' | 'auth' | 'paywall' | 'empty-state';

export interface OnboardingScreen {
  id: string;
  type: ScreenType;
  title: string;
  subtitle: string;
  image?: string;
  ctaText: string;
  secondaryCtaText?: string;
  canSkip?: boolean;
  permissionType?: 'camera' | 'location' | 'notifications';
  backgroundColor?: string;
}

export interface Flow {
  id: string;
  name: string;
  screens: OnboardingScreen[];
}

export interface SimulationLog {
  timestamp: number;
  screenId: string;
  action: 'next' | 'skip' | 'back' | 'accept_permission' | 'deny_permission' | 'view';
  duration: number;
}

export enum UserPersona {
  CURIOUS = 'Curious Learner',
  IMPATIENT = 'Impatient Power-user',
  SKEPTICAL = 'Skeptical Reviewer'
}

export interface AICritique {
  score: number;
  summary: string;
  improvements: string[];
}
