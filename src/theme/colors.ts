// TicketHub Design System Colors

export const lightColors = {
  primary: '#B8732B', // brass amber
  secondary: '#EC4899',
  success: '#3F7A5C',
  error: '#B3452C',
  warning: '#B8732B',
  
  background: '#F7F5F1', // warm paper
  surface: '#FDFBF8', // card/paper base
  surfaceVariant: '#EFEBE3', // elevation layer 1
  surfaceElevated: '#E5E0D5', // elevation layer 2
  border: '#E4E0D8', // divider/border
  disabled: 'rgba(228, 224, 216, 0.5)',

  gradientStart: '#F7F5F1',
  gradientEnd: '#EFEBE3',

  amber: {
    deep: '#8A5016',
    base: '#B8732B',
    bright: '#D18E45',
    glow: 'rgba(184, 115, 43, 0.12)',
  },

  paper: {
    base: '#FDFBF8',
    shadowed: '#E4E0D8',
    text: '#14213D',
  },

  category: {
    movies: '#B8732B',
    bus: '#3F7A5C',
    flights: '#3E7FBD',
    trains: '#B3452C',
    events: '#7A5CC0',
  },

  text: '#14213D', // deep navy ink primary text
  textSecondary: '#6B7280',
  textTertiary: '#8F95A0',
};

export const darkColors = {
  primary: '#E0A85C', // bright brass amber
  secondary: '#EC4899',
  success: '#5FA37D',
  error: '#D9694C',
  warning: '#E0A85C',
  
  background: '#0D1320', // deep ink navy
  surface: '#161E32', // card base
  surfaceVariant: '#1E2942', // elevation layer 1
  surfaceElevated: '#283554', // elevation layer 2
  border: '#2A3349',
  disabled: 'rgba(42, 51, 73, 0.5)',

  gradientStart: '#0D1320',
  gradientEnd: '#141B2E',

  amber: {
    deep: '#B07C37',
    base: '#E0A85C',
    bright: '#F2C991',
    glow: 'rgba(224, 168, 92, 0.18)',
  },

  paper: {
    base: '#F1ECE3',
    shadowed: '#2A3349',
    text: '#0D1320',
  },

  category: {
    movies: '#E0A85C',
    bus: '#5FA37D',
    flights: '#3E7FBD',
    trains: '#D9694C',
    events: '#7A5CC0',
  },

  text: '#F1ECE3', // warm off-white primary text
  textSecondary: '#9098AC',
  textTertiary: '#646E85',
};

// Default export — light colors as fallback for any non-hook context
export const colors = lightColors;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,
};

// Spatial UI smoother border radii
export const borderRadius = {
  sm: 10,
  md: 16,
  lg: 24,
};

export const shadows = {
  sm: {
    elevation: 2,
    shadowColor: '#14213D',
    shadowOpacity: 0.05,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
  },
  md: {
    elevation: 4,
    shadowColor: '#14213D',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 8 },
  },
  lg: {
    elevation: 8,
    shadowColor: '#14213D',
    shadowOpacity: 0.1,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 12 },
  },
};
