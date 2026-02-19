
import React from 'react';
import { OnboardingScreen, Flow } from './types';

export const INITIAL_SCREENS: OnboardingScreen[] = [
  {
    id: 's1',
    type: 'welcome',
    title: 'Welcome to FlowState',
    subtitle: 'The best way to manage your focus and productivity throughout the day.',
    image: 'https://picsum.photos/seed/flow1/800/1200',
    ctaText: 'Get Started',
    backgroundColor: '#ffffff'
  },
  {
    id: 's2',
    type: 'feature',
    title: 'Sync Everywhere',
    subtitle: 'Your tasks and notes are instantly available on all your devices.',
    image: 'https://picsum.photos/seed/flow2/800/1200',
    ctaText: 'Continue',
    canSkip: true
  },
  {
    id: 's3',
    type: 'permission',
    title: 'Stay Notified',
    subtitle: 'We use notifications to keep you on track with your deep work sessions.',
    ctaText: 'Allow Notifications',
    secondaryCtaText: 'Maybe Later',
    permissionType: 'notifications'
  },
  {
    id: 's4',
    type: 'auth',
    title: 'Create Account',
    subtitle: 'Secure your data and start your 7-day free trial today.',
    ctaText: 'Sign Up with Email',
    secondaryCtaText: 'Continue with Google'
  },
  {
    id: 's5',
    type: 'paywall',
    title: 'Unlock Pro',
    subtitle: 'Access unlimited workflows, advanced analytics, and priority support.',
    ctaText: 'Try Free & Subscribe',
    secondaryCtaText: 'Restore Purchase'
  }
];

export const DEFAULT_FLOW: Flow = {
  id: 'f1',
  name: 'Standard Growth Loop',
  screens: INITIAL_SCREENS
};

export const DEVICE_WIDTH = 375;
export const DEVICE_HEIGHT = 812;
