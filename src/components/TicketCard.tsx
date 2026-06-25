import React from 'react';
import { StyleSheet, View, Text, StyleProp, ViewStyle } from 'react-native';
import { spacing, borderRadius } from '../theme/colors';
import { useTheme } from '../hooks/useTheme';
import { Card } from './Card';
import { formatDate } from '../utils/helpers';

interface TicketCardProps {
  title: string;
  type: string;
  date: string;
  time: string;
  location: string;
  bookingId: string;
  status: 'completed' | 'upcoming' | 'cancelled';
  price: number;
  qrCode: string;
  style?: StyleProp<ViewStyle>;
}

export const TicketCard: React.FC<TicketCardProps> = ({
  title,
  type,
  date,
  time,
  location,
  bookingId,
  status,
  price,
  qrCode,
  style,
}) => {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const getStatusColor = () => {
    switch (status) {
      case 'completed':
        return colors.success;
      case 'upcoming':
        return colors.primary;
      case 'cancelled':
        return colors.error;
      default:
        return colors.textSecondary;
    }
  };

  return (
    <Card variant="paper" style={[styles.card, style]}>
      <View style={styles.header}>
        <View style={[styles.badge, { backgroundColor: getStatusColor() + '1A' }]}>
          <Text style={[styles.badgeText, { color: getStatusColor() }]}>
            {status.toUpperCase()}
          </Text>
        </View>
        <Text style={styles.bookingId}>ID: {bookingId}</Text>
      </View>

      <Text style={styles.title} numberOfLines={1}>
        {title}
      </Text>

      <View style={styles.detailsGrid}>
        <View style={styles.detailCol}>
          <Text style={styles.label}>DATE</Text>
          <Text style={styles.value}>{formatDate(date)}</Text>
        </View>
        <View style={styles.detailCol}>
          <Text style={styles.label}>TIME</Text>
          <Text style={styles.value}>{time}</Text>
        </View>
      </View>

      <View style={styles.detailsGrid}>
        <View style={styles.detailCol}>
          <Text style={styles.label}>LOCATION / PROVIDER</Text>
          <Text style={styles.value} numberOfLines={1}>
            {location}
          </Text>
        </View>
        <View style={styles.detailCol}>
          <Text style={styles.label}>PRICE</Text>
          <Text style={styles.value}>₹{price}</Text>
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.barcodeContainer}>
        <View style={styles.barcodeVisual}>
          {Array.from({ length: 28 }).map((_, i) => (
            <View
              key={i}
              style={[
                styles.barcodeLine,
                {
                  width: Math.random() > 0.4 ? 2 : 5,
                  marginRight: Math.random() > 0.5 ? 2 : 4,
                  opacity: Math.random() > 0.2 ? 1 : 0.4,
                },
              ]}
            />
          ))}
        </View>
        <Text style={styles.barcodeText}>{qrCode}</Text>
      </View>
    </Card>
  );
};

const getStyles = (colors: any) => StyleSheet.create({
  card: {
    padding: spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  badge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: 'bold',
  },
  bookingId: {
    fontSize: 12,
    color: '#5C5E62',
    fontWeight: '600',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.paper.text,
    marginBottom: spacing.md,
  },
  detailsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  detailCol: {
    flex: 1,
    paddingRight: spacing.xs,
  },
  label: {
    fontSize: 10,
    color: '#5C5E62',
    fontWeight: '600',
    marginBottom: 4,
  },
  value: {
    fontSize: 13,
    fontWeight: 'bold',
    color: colors.paper.text,
  },
  divider: {
    height: 1,
    backgroundColor: colors.paper.shadowed,
    marginBottom: spacing.md,
    borderStyle: 'dashed',
  },
  barcodeContainer: {
    alignItems: 'center',
    marginTop: spacing.xs,
  },
  barcodeVisual: {
    flexDirection: 'row',
    height: 40,
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  barcodeLine: {
    height: '100%',
    backgroundColor: colors.paper.text,
  },
  barcodeText: {
    fontSize: 12,
    color: '#5C5E62',
    letterSpacing: 2,
    fontWeight: '500',
  },
});
