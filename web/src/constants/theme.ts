/**
 * Tokens de Design System do StageFlow (v2.1 — docs/design-system.md)
 * Estética Dark Premium por padrão com suporte dinâmico a Light Mode e System.
 */
export const Colors = {
  dark: {
    background: '#0E0E12',
    surface: '#18161E',
    surfaceElevated: '#23202B',
    border: 'rgba(255, 255, 255, 0.08)',
    primary: '#6D48B2',
    accent: '#B99AF0',
    primarySoft: 'rgba(185, 154, 240, 0.14)',
    text: '#F5F2F8',
    textSecondary: '#A9A3B3',
    success: '#2F9E66',
    warning: '#D69E2E',
    danger: '#E5484D',
  },
  light: {
    background: '#F7F6FA',
    surface: '#FFFFFF',
    surfaceElevated: '#F0EDF7',
    border: 'rgba(24, 22, 29, 0.09)',
    primary: '#5E3A9E',
    accent: '#5E3A9E',
    primarySoft: '#EFE8FA',
    text: '#18161D',
    textSecondary: '#5E596B',
    success: '#1E7E4E',
    warning: '#B7791F',
    danger: '#C53030',
  },
} as const;

export type ThemePreference = 'DARK' | 'LIGHT' | 'SYSTEM';
