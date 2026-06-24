import React from 'react';
import { StyleSheet, Text, TouchableOpacity, StyleProp, ViewStyle } from 'react-native';
import { spacing, borderRadius } from '../theme/colors';
import { useTheme } from '../hooks/useTheme';
import { Card } from './Card';

interface CategoryCardProps {
  label: string;
  icon: string;
  onPress: () => void;
  selected?: boolean;
  style?: StyleProp<ViewStyle>;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({
  label,
  icon,
  onPress,
  selected = false,
  style,
}) => {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7} style={[styles.wrapper, style]}>
      <Card style={[styles.card, selected && styles.cardSelected]}>
        <Text style={styles.icon}>{icon}</Text>
        <Text style={[styles.label, selected && styles.labelSelected]}>{label}</Text>
      </Card>
    </TouchableOpacity>
  );
};

const getStyles = (colors: any) => StyleSheet.create({
  wrapper: {
    width: '48%',
    marginBottom: spacing.md,
  },
  card: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
    marginBottom: 0,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primary + '10',
  },
  icon: {
    fontSize: 32,
    marginBottom: spacing.sm,
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.text,
  },
  labelSelected: {
    color: colors.primary,
  },
});
