import React from 'react';
import { View, StyleSheet, StyleProp, ViewStyle, TouchableOpacity } from 'react-native';
import { spacing, borderRadius } from '../theme/colors';
import { useTheme } from '../hooks/useTheme';

interface CardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  variant?: 'raised-1' | 'raised-2' | 'paper';
}

export const Card: React.FC<CardProps> = ({ children, style, onPress, variant = 'raised-1' }) => {
  const { colors, isDark } = useTheme();
  const styles = getStyles(colors, isDark);

  const cardStyle = [
    styles.card,
    variant === 'raised-1' && styles.raised1,
    variant === 'raised-2' && styles.raised2,
    variant === 'paper' && styles.paper,
    style,
  ];

  if (onPress) {
    return (
      <TouchableOpacity 
        onPress={onPress} 
        activeOpacity={0.8} 
        style={cardStyle}
      >
        {children}
      </TouchableOpacity>
    );
  }

  return (
    <View style={cardStyle}>
      {children}
    </View>
  );
};

const getStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  card: {
    borderRadius: borderRadius.md, // Soft rounded corner (16px)
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  raised1: {
    backgroundColor: colors.surfaceVariant, // Layer 1
    // Dark mode uses borders, Light mode uses soft diffused shadow
    borderWidth: isDark ? 1 : 0,
    borderColor: isDark ? colors.border : 'transparent',
    shadowColor: '#14213D',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: isDark ? 0 : 0.05,
    shadowRadius: 10,
    elevation: isDark ? 0 : 2,
  },
  raised2: {
    backgroundColor: colors.surfaceElevated, // Layer 2
    borderWidth: isDark ? 1 : 0,
    borderColor: isDark ? colors.border : 'transparent',
    shadowColor: '#14213D',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: isDark ? 0 : 0.06,
    shadowRadius: 12,
    elevation: isDark ? 0 : 4,
  },
  paper: {
    backgroundColor: colors.paper.base, // Ticket-stub surface
    borderWidth: 1,
    borderColor: colors.paper.shadowed,
    shadowColor: '#14213D',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: isDark ? 0 : 0.06,
    shadowRadius: 12,
    elevation: isDark ? 0 : 4,
  },
});
