// src/theme/index.ts

// Each category has its own gradient pair + icon color
export const CategoryColors = {
  movies: {
    from: '#8A5016', // brass deep
    to: '#D18E45',   // brass bright
    icon: '#B8732B',
    label: 'Movies',
  },
  flights: {
    from: '#1E3A8A', // sky deep
    to: '#3E7FBD',   // sky blue
    icon: '#3E7FBD',
    label: 'Flights',
  },
  trains: {
    from: '#802613', // rust deep
    to: '#B3452C',   // rust
    icon: '#B3452C',
    label: 'Trains',
  },
  buses: {
    from: '#264E3A', // teal deep
    to: '#3F7A5C',   // teal
    icon: '#3F7A5C',
    label: 'Buses',
  },
  events: {
    from: '#4C1D95', // violet deep
    to: '#7A5CC0',   // violet
    icon: '#7A5CC0',
    label: 'Events',
  },
};

export const lightColorsIndex = {
  background: '#F7F5F1', // warm paper
  surface: '#FDFBF8', // card base
  card: '#EFEBE3', // elevation layer 1
  border: '#E4E0D8', // hairline border
  divider: '#E4E0D8',
  textPrimary: '#14213D', // deep navy primary text
  textSecondary: '#6B7280',
  textDisabled: '#8F95A0',
  textOnGradient: '#14213D',
  accent: '#B8732B', // brass amber
  accentLight: 'rgba(184, 115, 43, 0.12)',
  success: '#3F7A5C',
  warning: '#B8732B',
  error: '#B3452C',
  shadowColor: '#14213D',
};

export const darkColorsIndex = {
  background: '#0D1320', // deep ink navy
  surface: '#161E32', // card base
  card: '#1E2942', // elevation layer 1
  border: '#2A3349',
  divider: '#2A3349',
  textPrimary: '#F1ECE3', // warm off-white primary text
  textSecondary: '#9098AC',
  textDisabled: '#646E85',
  textOnGradient: '#0D1320',
  accent: '#E0A85C', // bright brass amber
  accentLight: 'rgba(224, 168, 92, 0.18)',
  success: '#5FA37D',
  warning: '#E0A85C',
  error: '#D9694C',
  shadowColor: '#000000',
};

// Default export — light colors as fallback
export const Colors = lightColorsIndex;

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
    shadowColor: '#14213D',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  medium: {
    shadowColor: '#14213D',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.06,
    shadowRadius: 14,
    elevation: 6,
  },
  colored: (hex: string) => ({
    shadowColor: hex,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.18,
    shadowRadius: 12,
    elevation: 8,
  }),
};
