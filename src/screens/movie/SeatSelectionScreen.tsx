import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView,
  StyleSheet,
  View,
  Text,
  TouchableOpacity } from 'react-native';
import { spacing, borderRadius } from '../../theme/colors';
import { useTheme } from '../../hooks/useTheme';
import { Card, Button, Badge } from '../../components';

interface Seat {
  id: string;
  row: string;
  number: number;
  type: 'regular' | 'premium' | 'recliner';
  available: boolean;
  selected: boolean;
  price: number;
}

interface MovieSeatsScreenProps {
  navigation?: any;
  route?: any;
}

const ROWS = 'ABCDEFGHIJ'.split('');
const SEATS_PER_ROW = 12;

export const MovieSeatsScreen: React.FC<MovieSeatsScreenProps> = ({
  navigation,
  route,
}) => {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const [seats, setSeats] = useState<Seat[]>(() => {
    const allSeats: Seat[] = [];
    ROWS.forEach((row, rowIndex) => {
      for (let col = 1; col <= SEATS_PER_ROW; col++) {
        const seatType =
          col < 4
            ? 'recliner'
            : col < 9
            ? 'premium'
            : 'regular';
        allSeats.push({
          id: `${row}${col}`,
          row,
          number: col,
          type: seatType,
          available: Math.random() > 0.3,
          selected: false,
          price: seatType === 'recliner' ? 300 : seatType === 'premium' ? 200 : 150,
        });
      }
    });
    return allSeats;
  });

  const selectedSeats = seats.filter((s) => s.selected);
  const totalPrice = selectedSeats.reduce((sum, s) => sum + s.price, 0);

  const handleSeatPress = (seatId: string) => {
    const seat = seats.find((s) => s.id === seatId);
    if (!seat || !seat.available) return;

    setSeats(
      seats.map((s) =>
        s.id === seatId ? { ...s, selected: !s.selected } : s,
      ),
    );
  };

  const getSeatColor = (seat: Seat) => {
    if (!seat.available) return colors.disabled;
    if (seat.selected) return colors.primary;
    return seat.type === 'recliner'
      ? '#FFD700'
      : seat.type === 'premium'
      ? colors.secondary
      : colors.border;
  };

  const renderSeatGrid = () => {
    return ROWS.map((row, rowIndex) => (
      <View key={row} style={styles.seatRow}>
        <Text style={styles.rowLabel}>{row}</Text>
        <View style={styles.seatsInRow}>
          {Array.from({ length: SEATS_PER_ROW }).map((_, colIndex) => {
            const seat = seats.find(
              (s) => s.row === row && s.number === colIndex + 1,
            );
            return (
              <TouchableOpacity
                key={`${row}${colIndex + 1}`}
                style={[
                  styles.seat,
                  {
                    backgroundColor: getSeatColor(seat!),
                    borderColor: seat!.selected
                      ? colors.primary
                      : colors.border,
                  },
                ]}
                onPress={() => handleSeatPress(seat!.id)}
                disabled={!seat!.available}
              >
                <Text
                  style={[
                    styles.seatNumber,
                    {
                      color: seat!.available
                        ? colors.background
                        : colors.textTertiary,
                    },
                  ]}
                >
                  {colIndex + 1}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
        <Text style={styles.rowLabel}>{row}</Text>
      </View>
    ));
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation?.goBack()}>
            <Text style={styles.backButton}>Back</Text>
          </TouchableOpacity>
          <Text style={styles.screenTitle}>Select Seats</Text>
          <View style={{ width: 50 }} />
        </View>

        <Card style={styles.screenIndicator}>
          <View style={styles.screenLine} />
          <Text style={styles.screenText}>Screen</Text>
        </Card>

        <View style={styles.seatsGridContainer}>
          {renderSeatGrid()}
        </View>

        <View style={styles.legendContainer}>
          <View style={styles.legendItem}>
            <View
              style={[styles.legendSeat, { backgroundColor: colors.border }]}
            />
            <Text style={styles.legendText}>Available</Text>
          </View>
          <View style={styles.legendItem}>
            <View
              style={[
                styles.legendSeat,
                { backgroundColor: colors.secondary },
              ]}
            />
            <Text style={styles.legendText}>Premium</Text>
          </View>
          <View style={styles.legendItem}>
            <View
              style={[styles.legendSeat, { backgroundColor: '#FFD700' }]}
            />
            <Text style={styles.legendText}>Recliner</Text>
          </View>
          <View style={styles.legendItem}>
            <View
              style={[styles.legendSeat, { backgroundColor: colors.primary }]}
            />
            <Text style={styles.legendText}>Selected</Text>
          </View>
        </View>

        <Card style={styles.summaryCard}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Selected Seats</Text>
            <Text style={styles.summaryValue}>
              {selectedSeats.length > 0
                ? selectedSeats.map((s) => s.id).join(', ')
                : 'None'}
            </Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Seat Count</Text>
            <Text style={styles.summaryValue}>{selectedSeats.length}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.summaryRow}>
            <Text style={styles.totalLabel}>Total Price</Text>
            <Text style={styles.totalPrice}>₹{totalPrice}</Text>
          </View>
        </Card>

        <View style={styles.buttonContainer}>
          <Button
            title={`Continue - ₹${totalPrice}`}
            onPress={() =>
              navigation?.navigate('Review', { seats: selectedSeats, amount: totalPrice })
            }
            disabled={selectedSeats.length === 0}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const getStyles = (colors: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    backgroundColor: colors.background,
  },
  backButton: {
    fontSize: 16,
    color: colors.primary,
    fontWeight: '600',
  },
  screenTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
  },
  screenIndicator: {
    marginHorizontal: spacing.lg,
    marginVertical: spacing.lg,
    alignItems: 'center',
  },
  screenLine: {
    width: 200,
    height: 4,
    backgroundColor: colors.primary,
    borderRadius: borderRadius.sm,
    marginBottom: spacing.sm,
  },
  screenText: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  seatsGridContainer: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  seatRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  rowLabel: {
    width: 20,
    textAlign: 'center',
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  seatsInRow: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  seat: {
    width: 32,
    height: 32,
    borderRadius: borderRadius.sm,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  seatNumber: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  legendContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  legendSeat: {
    width: 24,
    height: 24,
    borderRadius: borderRadius.sm,
    marginRight: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  legendText: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  summaryCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  summaryLabel: {
    fontSize: 14,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  summaryValue: {
    fontSize: 14,
    color: colors.text,
    fontWeight: 'bold',
    textAlign: 'right',
    flex: 1,
    marginLeft: spacing.lg,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
  },
  totalLabel: {
    fontSize: 16,
    color: colors.text,
    fontWeight: 'bold',
  },
  totalPrice: {
    fontSize: 18,
    color: colors.primary,
    fontWeight: 'bold',
  },
  buttonContainer: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
});
