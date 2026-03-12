/**
 * Sistema de diseño de la app
 * Colores + Tipografías centralizadas
 */

import { Platform } from 'react-native';

/* =========================
   COLORES BASE
========================= */

const brandPrimary = '#00E5FF';
const brandSecondary = '#7C3AED';

/* =========================
   TEMA CLARO
========================= */

const lightTheme = {
  background: '#F8FAFC',
  surface: '#FFFFFF',
  border: '#E2E8F0',

  text: '#0F172A',
  textSecondary: '#475569',
  textMuted: '#94A3B8',

  primary: brandPrimary,
  secondary: brandSecondary,

  success: '#22C55E',
  danger: '#EF4444',
  warning: '#F59E0B',

  icon: '#64748B',

  tabIconDefault: '#94A3B8',
  tabIconSelected: brandPrimary,
};

/* =========================
   TEMA OSCURO
========================= */

const darkTheme = {
  background: '#0B1120',
  surface: '#1F2937',
  border: '#374151',

  text: '#F9FAFB',
  textSecondary: '#CBD5F5',
  textMuted: '#9CA3AF',

  primary: brandPrimary,
  secondary: brandSecondary,

  success: '#22FF88',
  danger: '#FF4D6D',
  warning: '#FFC300',

  icon: '#9CA3AF',

  tabIconDefault: '#6B7280',
  tabIconSelected: brandPrimary,
};

/* =========================
   EXPORT COLORES
========================= */

export const Colors = {
  light: lightTheme,
  dark: darkTheme,
};

/* =========================
   TIPOGRAFÍAS
========================= */

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },

  android: {
    sans: 'sans-serif',
    serif: 'serif',
    rounded: 'sans-serif',
    mono: 'monospace',
  },

  web: {
    sans: "system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', sans-serif",
    mono: "Menlo, Monaco, Consolas, 'Courier New', monospace",
  },

  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
});