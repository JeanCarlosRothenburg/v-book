/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://unistyl.es/), etc.
 */

import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#111113',
    textSecondary: '#5E626B',
    background: '#FFFFFF',
    backgroundElement: '#F2F2F4',
    backgroundSelected: '#E4E4E8',
    border: '#E6E6EA',
    tint: '#17734A',
    onTint: '#FFFFFF',
  },
  dark: {
    text: '#F4F4F5',
    textSecondary: '#A5A8B0',
    background: '#0E0E10',
    backgroundElement: '#1B1B1F',
    backgroundSelected: '#2A2A30',
    border: '#26262B',
    tint: '#7CCB9E',
    onTint: '#0E0E10',
  },
} as const;

export const IconSizes = { small: 10, medium: 20, large: 32 } as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

// Capa de reserva (livro sem imagem): cor escolhida pelo id, com o título em cima.
export const BookCoverColors = [
  '#3B5BDB',
  '#C2255C',
  '#2B8A3E',
  '#E8590C',
  '#7048E8',
  '#0C8599',
  '#B08800',
  '#862E9C',
] as const;

export const BookCoverTextColor = '#FFFFFF';

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
  seven: 96,
} as const;

export const MaxContentWidth = 800;

export const Radius = {
  small: 8,
  medium: 12,
  large: 20,
  full: 99999,
} as const;
