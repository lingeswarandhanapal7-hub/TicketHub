import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView,
  StyleSheet,
  View,
  Text,
  TouchableOpacity } from 'react-native';
import { spacing, borderRadius } from '../../theme/colors';
import { useTheme } from '../../hooks/useTheme';
import { Card, Button } from '../../components';
import { mockBusSeats } from '../../data/mockBuses';

interface BusSeatsScreenProps {
  navigation?: any;
  route?: any;
}

export const BusSeatsScreen: React.FC<BusSeatsScreenProps> = ({
  navigation,
  route,
}) => {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const busId = route?.params?.busId || '1';

  const handleSeatPress = (seatId: string) => {
    const seat = mockBusSeats.find((s) => s.id === seatId);
    if (!seat || !seat.available) return;

    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter((s) => s !== seatId));
    } else {
      setSelectedSeats([...selectedSeats, seatId]);
    }
  };

  const totalPrice = selectedSeats.reduce((sum, seatId) => {
    const seat = mockBusSeats.find((s) => s.id === seatId);
    return sum + (seat?.price || 0);
  }, 0);

  // Group seats by row (4 seats per row, 2x2 configuration)
  const seatsByRow = Array.from({ length: 9 }, (_, i) => {
    const rowNum = i;
    return mockBusSeats.filter((s) => s.row === rowNum);
  });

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

        <Card style={styles.busLayoutCard}>
          <Text style={styles.busLayoutTitle}>Bus Seat Layout</Text>
          <Text style={styles.layoutNote}>2x2 Configuration (Sleeper)</Text>

          <View style={styles.seatsContainer}>
            {seatsByRow.map((row, rowIndex) => (
              <View key={rowIndex} style={styles.seatRow}>
                <Text style={styles.rowLabel}>
                  {String.fromCharCode(65 + rowIndex)}
                </Text>

                {/* Left pair */}
                <View style={styles.seatPair}>
                  {row.slice(0, 2).map((seat) => (
                    <TouchableOpacity
                      key={seat.id}
                      style={[
                        styles.seat,
                        {
                          backgroundColor: !seat.available
                            ? colors.disabled
                            : selectedSeats.includes(seat.id)
                            ? colors.primary
                            : colors.surface,
                          borderColor: selectedSeats.includes(seat.id)
                            ? colors.primary
                            : colors.border,
                        },
                      ]}
                      onPress={() => handleSeatPress(seat.id)}
                      disabled={!seat.available}
                    >
                      <Text
                        style={[
                          styles.seatText,
                          {
                            color: selectedSeats.includes(seat.id)
                              ? colors.background
                              : colors.text,
                          },
                        ]}
                      >
                        {seat.number}
                      </Text>
                      {seat.gender && (
                        <Text style={styles.genderIndicator}>
                          {seat.gender === 'M' ? '♂' : '♀'}
                        </Text>
                      )}
                    </TouchableOpacity>
                  ))}
                </View>

                {/* Middle aisle */}
                <View style={styles.aisle} />

                {/* Right pair */}
                <View style={styles.seatPair}>
                  {row.slice(2, 4).map((seat) => (
                    <TouchableOpacity
                      key={seat.id}
                      style={[
                        styles.seat,
                        {
                          backgroundColor: !seat.available
                            ? colors.disabled
                            : selectedSeats.includes(seat.id)
                            ? colors.primary
                            : colors.surface,
                          borderColor: selectedSeats.includes(seat.id)
                            ? colors.primary
                            : colors.border,
                        },
                      ]}
                      onPress={() => handleSeatPress(seat.id)}
                      disabled={!seat.available}
                    >
                      <Text
                        style={[
                          styles.seatText,
                          {
                            color: selectedSeats.includes(seat.id)
                              ? colors.background
                              : colors.text,
                          },
                        ]}
                      >
                        {seat.number}
                      </Text>
                      {seat.gender && (
                        <Text style={styles.genderIndicator}>
                          {seat.gender === 'M' ? '♂' : '♀'}
                        </Text>
                      )}
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            ))}
          </View>

          <View style={styles.legendContainer}>
            <View style={styles.legendItem}>
              <View style={[styles.legendSeat, { backgroundColor: colors.surface }]} />
              <Text style={styles.legendText}>Available</Text>
            </View>
            <View style={styles.legendItem}>
              <View
                style={[styles.legendSeat, { backgroundColor: colors.primary }]}
              />
              <Text style={styles.legendText}>Selected</Text>
            </View>
            <View style={styles.legendItem}>
              <View
                style={[styles.legendSeat, { backgroundColor: colors.disabled }]}
              />
              <Text style={styles.legendText}>Booked</Text>
            </View>
          </View>
        </Card>

        <Card style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Selected Seats</Text>
          <Text style={styles.selectedSeatsText}>
            {selectedSeats.length > 0
              ? selectedSeats.join(', ')
              : 'No seats selected'}
          </Text>

          <View style={styles.divider} />

          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Total: </Text>
            <Text style={styles.priceValue}>₹{totalPrice}</Text>
          </View>
        </Card>

        <View style={styles.buttonContainer}>
          <Button
            title={`Continue - ₹${totalPrice}`}
            onPress={() =>
              navigation?.navigate('Review', { seats: selectedSeats, total: totalPrice })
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
  busLayoutCard: {
    margin: spacing.lg,
  },
  busLayoutTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.sm,
  },
  layoutNote: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: spacing.lg,
  },
  seatsContainer: {
    marginBottom: spacing.lg,
  },
  seatRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  rowLabel: {
    width: 20,
    textAlign: 'center',
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.textSecondary,
  },
  seatPair: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  seat: {
    width: 50,
    height: 50,
    borderRadius: borderRadius.sm,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  seatText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  genderIndicator: {
    fontSize: 10,
    marginTop: spacing.xs,
  },
  aisle: {
    width: 20,
  },
  legendContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  legendItem: {
    alignItems: 'center',
  },
  legendSeat: {
    width: 24,
    height: 24,
    borderRadius: borderRadius.sm,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  legendText: {
    fontSize: 11,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  summaryCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.md,
  },
  selectedSeatsText: {
    fontSize: 14,
    color: colors.primary,
    fontWeight: '600',
    marginBottom: spacing.md,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginBottom: spacing.md,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
  },
  priceValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.primary,
  },
  buttonContainer: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
});
