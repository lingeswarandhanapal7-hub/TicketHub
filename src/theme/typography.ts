import { StyleSheet } from 'react-native';

export const typography = {
  fontFamily: {
    regular: 'System',
    medium: 'System',
    bold: 'System',
  },
  sizes: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    xxl: 24,
    xxxl: 28,
  },
  weights: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  },
};

export const textStyles = StyleSheet.create({
  h1: {
    fontSize: typography.sizes.xxxl,
    fontWeight: typography.weights.bold,
  },
  h2: {
    fontSize: typography.sizes.xxl,
    fontWeight: typography.weights.bold,
  },
  h3: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.semibold,
  },
  bodyLarge: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.regular,
  },
  bodyMedium: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.regular,
  },
  bodySmall: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.regular,
  },
  button: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.medium,
  },
});
