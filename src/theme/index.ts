// src/theme/index.ts
import { Appearance } from 'react-native';
import { store } from '../redux/store';

// Each category has its own gradient pair + icon color
export const CategoryColors = {
  movies: {
    from: '#FF6B6B',   // warm coral
    to: '#FF8E53',     // amber
    icon: '#FF6B6B',
    label: 'Movies',
  },
  flights: {
    from: '#4FACFE',   // sky blue
    to: '#00F2FE',     // cyan
    icon: '#4FACFE',
    label: 'Flights',
  },
  trains: {
    from: '#43E97B',   // fresh green
    to: '#38F9D7',     // teal
    icon: '#43E97B',
    label: 'Trains',
  },
  buses: {
    from: '#FA709A',   // pink
    to: '#FEE140',     // yellow
    icon: '#FA709A',
    label: 'Buses',
  },
  events: {
    from: '#A18CD1',   // soft purple
    to: '#FBC2EB',     // blush
    icon: '#A18CD1',
    label: 'Events',
  },
};

export const lightColorsIndex = {
  // Base
  background: '#F7F4F0',      // warm off-white
  surface: '#FFFFFF',
  card: '#FFFFFF',
  border: '#EBEBEB',
  divider: '#F0EDE8',

  // Text
  textPrimary: '#1A1A2E',     // deep navy
  textSecondary: '#7B7B8F',
  textDisabled: '#C4C4CF',
  textOnGradient: '#FFFFFF',

  // Accent
  accent: '#FF6B6B',          // warm coral
  accentLight: '#FF6B6B18',

  // Semantic
  success: '#2DCB73',
  warning: '#FFC542',
  error: '#FF4D4F',

  // Shadows
  shadowColor: '#1A1A2E',
};

export const darkColorsIndex = {
  // Base
  background: '#121214',      // very dark warm background
  surface: '#1A1A1E',
  card: '#1A1A1E',
  border: '#2C2C35',
  divider: '#22222A',

  // Text
  textPrimary: '#F5F5FA',
  textSecondary: '#A0A0B0',
  textDisabled: '#4A4A5A',
  textOnGradient: '#FFFFFF',

  // Accent
  accent: '#FF8585',          // slightly lighter warm coral for readability
  accentLight: '#FF858518',

  // Semantic
  success: '#3EE087',
  warning: '#FFD066',
  error: '#FF6668',

  // Shadows
  shadowColor: '#000000',
};

// Colors proxy for dynamic access
export const Colors = new Proxy({}, {
  get(target, prop: string) {
    let mode = 'system';
    try {
      mode = store.getState().theme.mode;
    } catch (e) {
      // Store not initialized yet
    }
    
    const systemScheme = Appearance.getColorScheme();
    const isDark = mode === 'system' ? systemScheme === 'dark' : mode === 'dark';
    
    const activeColors = isDark ? darkColorsIndex : lightColorsIndex;
    return activeColors[prop as keyof typeof lightColorsIndex];
  }
}) as typeof lightColorsIndex;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const Radius = {
  badge: 6,
  chip: 10,
  button: 14,
  card: 20,
  input: 14,
  pill: 100,
  ticket: 16,
};

export const FontSize = {
  hero: 36,
  h1: 26,
  h2: 20,
  h3: 17,
  body: 15,
  small: 13,
  label: 11,
};

export const FontWeight = {
  regular: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
  extrabold: '800' as const,
};

export const LetterSpacing = {
  tight: -0.3,
  normal: 0,
  wide: 0.8,
  extraWide: 1.5,
};

export const Shadow = {
  soft: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  medium: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 20,
    elevation: 8,
  },
  colored: (hex: string) => ({
    shadowColor: hex,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 14,
    elevation: 8,
  }),
};
