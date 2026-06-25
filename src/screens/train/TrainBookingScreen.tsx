import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView,
  StyleSheet,
  View,
  Text,
  TouchableOpacity } from 'react-native';
import { spacing, borderRadius } from '../../theme/colors';
import { useTheme } from '../../hooks/useTheme';
import { Card, Button, Badge, Chip, Icon } from '../../components';
import { mockBerths } from '../../data/mockTrains';

interface TrainClassSelectionScreenProps {
  navigation?: any;
  route?: any;
}

export const TrainClassSelectionScreen: React.FC<TrainClassSelectionScreenProps> = ({
  navigation,
  route,
}) => {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const [selectedBerths, setSelectedBerths] = useState<string[]>([]);
  const [autoAllocate, setAutoAllocate] = useState(false);

  const handleBerthPress = (berthId: string) => {
    const berth = mockBerths.find((b) => b.id === berthId);
    if (!berth || !berth.available) return;

    if (selectedBerths.includes(berthId)) {
      setSelectedBerths(selectedBerths.filter((b) => b !== berthId));
    } else {
      setSelectedBerths([...selectedBerths, berthId]);
    }
  };

  const totalPrice = selectedBerths.reduce((sum, berthId) => {
    const berth = mockBerths.find((b) => b.id === berthId);
    return sum + (berth?.price || 0);
  }, 0);

  const berthsByType = {
    lower: mockBerths.filter((b) => b.type === 'lower'),
    middle: mockBerths.filter((b) => b.type === 'middle'),
    upper: mockBerths.filter((b) => b.type === 'upper'),
    side: mockBerths.filter((b) => b.type === 'side'),
  };

  const renderBerthGrid = () => {
    return (
      <View>
        {Object.entries(berthsByType).map(([type, berths]) => (
          <View key={type}>
            <Text style={styles.typeHeader}>
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </Text>
            <View style={styles.berthGrid}>
              {berths.slice(0, 12).map((berth) => (
                <TouchableOpacity
                  key={berth.id}
                  style={[
                    styles.berth,
                    {
                      backgroundColor: !berth.available
                        ? colors.disabled
                        : selectedBerths.includes(berth.id)
                        ? colors.primary
                        : colors.surface,
                      borderColor: selectedBerths.includes(berth.id)
                        ? colors.primary
                        : colors.border,
                    },
                  ]}
                  onPress={() => handleBerthPress(berth.id)}
                  disabled={!berth.available}
                >
                  <Text
                    style={[
                      styles.berthText,
                      {
                        color: selectedBerths.includes(berth.id)
                          ? colors.background
                          : colors.text,
                      },
                    ]}
                  >
                    {berth.number}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation?.goBack()}>
            <Text style={styles.backButton}>Back</Text>
          </TouchableOpacity>
          <Text style={styles.screenTitle}>Select Berth</Text>
          <View style={{ width: 50 }} />
        </View>

        <Card style={styles.allocationCard}>
          <Text style={styles.allocationTitle}>Allocation Preference</Text>
          <TouchableOpacity
            style={styles.autoAllocateButton}
            onPress={() => setAutoAllocate(!autoAllocate)}
          >
            <View
              style={[
                styles.checkbox,
                { backgroundColor: autoAllocate ? colors.primary : colors.background },
              ]}
            >
              {autoAllocate && (
                <Text style={styles.checkmark}><Icon name="checkmark" size={22} color={colors.primary} /></Text>
              )}
            </View>
            <Text style={styles.autoAllocateLabel}>
              Auto Allocate Berth (System assigns best available)
            </Text>
          </TouchableOpacity>
        </Card>

        {!autoAllocate && (
          <>
            <Card style={styles.berthGridCard}>
              <Text style={styles.gridTitle}>Berth Layout</Text>
              {renderBerthGrid()}
            </Card>

            <View style={styles.legendContainer}>
              <View style={styles.legendItem}>
                <View style={[styles.legendSquare, { backgroundColor: colors.surface }]} />
                <Text style={styles.legendText}>Available</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendSquare, { backgroundColor: colors.primary }]} />
                <Text style={styles.legendText}>Selected</Text>
              </View>
              <View style={styles.legendItem}>
                <View
                  style={[styles.legendSquare, { backgroundColor: colors.disabled }]}
                />
                <Text style={styles.legendText}>Booked</Text>
              </View>
            </View>
          </>
        )}

        <Card style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Booking Summary</Text>
          {autoAllocate ? (
            <Text style={styles.summaryText}>
              Auto allocation will assign the best available berth(s)
            </Text>
          ) : (
            <>
              <Text style={styles.selectedText}>
                Selected: {selectedBerths.length > 0 ? selectedBerths.join(', ') : 'None'}
              </Text>
              <View style={styles.divider} />
              <View style={styles.priceRow}>
                <Text style={styles.priceLabel}>Total: </Text>
                <Text style={styles.priceValue}>₹{totalPrice}</Text>
              </View>
            </>
          )}
        </Card>

        <View style={styles.buttonContainer}>
          <Button
            title={
              autoAllocate
                ? 'Continue with Auto Allocation'
                : `Continue - ₹${totalPrice}`
            }
            onPress={() =>
              navigation?.navigate('Review', {
                berths: autoAllocate ? 'auto' : selectedBerths,
                total: autoAllocate ? 3200 : totalPrice,
              })
            }
            disabled={!autoAllocate && selectedBerths.length === 0}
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
  allocationCard: {
    margin: spacing.lg,
  },
  allocationTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.lg,
  },
  autoAllocateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    backgroundColor: colors.surface,
    minHeight: 44,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: borderRadius.sm,
    borderWidth: 2,
    borderColor: colors.primary,
    marginRight: spacing.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmark: {
    color: colors.background,
    fontSize: 14,
    fontWeight: 'bold',
  },
  autoAllocateLabel: {
    fontSize: 14,
    color: colors.text,
    fontWeight: '500',
    flex: 1,
  },
  berthGridCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  gridTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.lg,
  },
  typeHeader: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.md,
    marginTop: spacing.lg,
  },
  berthGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  berth: {
    width: '23%',
    aspectRatio: 1,
    borderRadius: borderRadius.md,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  berthText: {
    fontSize: 12,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  legendContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  legendItem: {
    alignItems: 'center',
  },
  legendSquare: {
    width: 20,
    height: 20,
    borderRadius: borderRadius.sm,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  legendText: {
    fontSize: 11,
    color: colors.textSecondary,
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
  summaryText: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  selectedText: {
    fontSize: 13,
    color: colors.primary,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.md,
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
