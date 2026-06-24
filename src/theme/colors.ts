import { Appearance } from 'react-native';
import { store } from '../redux/store';

// TripTix Design System Colors
export const lightColors = {
  primary: '#6366F1',
  secondary: '#EC4899',
  success: '#10B981',
  error: '#EF4444',
  warning: '#F59E0B',
  background: '#FFFFFF',
  surface: '#F3F4F6',
  surfaceVariant: '#E5E7EB',
  text: '#1F2937',
  textSecondary: '#6B7280',
  textTertiary: '#9CA3AF',
  border: '#D1D5DB',
  disabled: '#D1D5DB',
};

export const darkColors = {
  primary: '#818CF8', // slightly lighter indigo for dark mode readability
  secondary: '#F472B6', // lighter pink
  success: '#34D399',
  error: '#F87171',
  warning: '#FBBF24',
  background: '#0F172A', // Slate 900 (deep background)
  surface: '#1E293B', // Slate 800 (card surface)
  surfaceVariant: '#334155', // Slate 700
  text: '#F8FAFC', // Slate 50
  textSecondary: '#94A3B8', // Slate 400
  textTertiary: '#64748B', // Slate 500
  border: '#334155', // Slate 700
  disabled: '#475569', // Slate 600
};

// Legacy proxy for compatibility and non-React context access
export const colors = new Proxy({}, {
  get(target, prop: string) {
    let mode = 'system';
    try {
      mode = store.getState().theme.mode;
    } catch (e) {
      // Store might not be initialized yet
    }
    
    const systemScheme = Appearance.getColorScheme();
    const isDark = mode === 'system' ? systemScheme === 'dark' : mode === 'dark';
    
    const activeColors = isDark ? darkColors : lightColors;
    return activeColors[prop as keyof typeof lightColors];
  }
}) as typeof lightColors;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,
};

export const borderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
};

export const shadows = {
  sm: {
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
  },
  md: {
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  lg: {
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
};
