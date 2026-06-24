import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { spacing, borderRadius } from '../theme/colors';
import { useTheme } from '../hooks/useTheme';

export interface SeatItem {
  id: string;
  label: string;
  status: 'available' | 'booked' | 'selected' | 'premium';
  price: number;
}

interface SeatMapProps {
  seats: SeatItem[];
  numColumns: number;
  onSeatPress: (seatId: string) => void;
}

export const SeatMap: React.FC<SeatMapProps> = ({
  seats,
  numColumns,
  onSeatPress,
}) => {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const renderSeat = (seat: SeatItem) => {
    let backgroundColor = colors.border;
    let textColor = colors.text;
    let borderColor = colors.border;

    if (seat.status === 'booked') {
      backgroundColor = colors.disabled;
      textColor = colors.textTertiary;
      borderColor = colors.disabled;
    } else if (seat.status === 'selected') {
      backgroundColor = colors.primary;
      textColor = colors.background;
      borderColor = colors.primary;
    } else if (seat.status === 'premium') {
      backgroundColor = colors.secondary + '15';
      textColor = colors.secondary;
      borderColor = colors.secondary;
    }

    return (
      <TouchableOpacity
        key={seat.id}
        style={[
          styles.seat,
          {
            backgroundColor,
            borderColor,
          },
        ]}
        onPress={() => onSeatPress(seat.id)}
        disabled={seat.status === 'booked'}
      >
        <Text
          style={[
            styles.seatLabel,
            {
              color: textColor,
            },
          ]}
        >
          {seat.label}
        </Text>
      </TouchableOpacity>
    );
  };

  const rows: SeatItem[][] = [];
  for (let i = 0; i < seats.length; i += numColumns) {
    rows.push(seats.slice(i, i + numColumns));
  }

  return (
    <ScrollView horizontal contentContainerStyle={styles.scrollContainer} showsHorizontalScrollIndicator={false}>
      <View style={styles.grid}>
        {rows.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.row}>
            {row.map((seat) => renderSeat(seat))}
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

const getStyles = (colors: any) => StyleSheet.create({
  scrollContainer: {
    paddingVertical: spacing.md,
  },
  grid: {
    flexDirection: 'column',
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
    marginBottom: spacing.sm,
    gap: spacing.sm,
  },
  seat: {
    width: 32,
    height: 32,
    borderRadius: borderRadius.sm,
    borderWidth: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  seatLabel: {
    fontSize: 10,
    fontWeight: 'bold',
  },
});
