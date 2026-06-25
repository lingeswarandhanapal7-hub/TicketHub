import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Alert } from 'react-native';
import { spacing, borderRadius } from '../../theme/colors';
import { useTheme } from '../../hooks/useTheme';
import { Card, Button } from '../../components';

interface ReviewScreenProps {
  navigation?: any;
  route?: any;
}

export const ReviewScreen: React.FC<ReviewScreenProps> = ({
  navigation,
  route,
}) => {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [discountAmount, setDiscountAmount] = useState(0);

  // Get actual data from route params
  const selectedSeats = route?.params?.seats || [];
  const baseAmount = route?.params?.amount || 0;

  // Dynamic booking summary based on actual selection
  const bookingSummary = {
    basePrice: baseAmount,
    taxes: Math.round(baseAmount * 0.1),
    fees: baseAmount > 0 ? 100 : 0,
  };

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'SAVE30') {
      setPromoApplied(true);
      setDiscountAmount(Math.round(bookingSummary.basePrice * 0.3));
    } else if (promoCode.trim()) {
      Alert.alert('Error', 'Invalid promo code');
    }
  };

  const totalBeforeDiscount =
    bookingSummary.basePrice + bookingSummary.taxes + bookingSummary.fees;
  const totalAfterDiscount = totalBeforeDiscount - discountAmount;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation?.goBack()}>
            <Text style={styles.backButton}>Back</Text>
          </TouchableOpacity>
          <Text style={styles.screenTitle}>Review Booking</Text>
          <View style={{ width: 50 }} />
        </View>

        <Card style={styles.bookingCard}>
          <Text style={styles.cardTitle}>Booking Summary</Text>

          <View style={styles.summaryRow}>
            <Text style={styles.label}>Base Price</Text>
            <Text style={styles.value}>₹{bookingSummary.basePrice}</Text>
          </View>

          <View style={styles.summaryRow}>
            <Text style={styles.label}>Taxes</Text>
            <Text style={styles.value}>₹{bookingSummary.taxes}</Text>
          </View>

          <View style={styles.summaryRow}>
            <Text style={styles.label}>Convenience Fee</Text>
            <Text style={styles.value}>₹{bookingSummary.fees}</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.summaryRow}>
            <Text style={styles.subtotalLabel}>Subtotal</Text>
            <Text style={styles.subtotalValue}>₹{totalBeforeDiscount}</Text>
          </View>

          {promoApplied && (
            <>
              <View style={styles.summaryRow}>
                <Text style={styles.discountLabel}>Discount (SAVE30)</Text>
                <Text style={styles.discountValue}>-₹{discountAmount}</Text>
              </View>
              <View style={styles.divider} />
            </>
          )}

          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total Amount</Text>
            <Text style={styles.totalAmount}>₹{totalAfterDiscount}</Text>
          </View>
        </Card>

        <Card style={styles.promoCard}>
          <Text style={styles.cardTitle}>Apply Promo Code</Text>
          <View style={styles.promoInputContainer}>
            <View style={styles.inputWrapper}>
              <Text style={styles.promoInputLabel}>Promo Code</Text>
              <View style={styles.input}>
                <Text style={styles.inputValue}>
                  {promoCode || 'Enter code (e.g., SAVE30)'}
                </Text>
              </View>
            </View>
            <Button
              title="Apply"
              onPress={handleApplyPromo}
              variant="secondary"
              size="sm"
            />
          </View>
          {promoApplied && (
            <Text style={styles.successMessage}>Promo code applied!</Text>
          )}
          <Text style={styles.promoHint}>Try SAVE30 for 30% discount</Text>
        </Card>

        <Card style={styles.breakdownCard}>
          <Text style={styles.cardTitle}>Breakdown</Text>
          {selectedSeats.length > 0 ? (
            selectedSeats.map((seat: any, index: number) => (
              <View key={seat.id || index} style={styles.breakdownItem}>
                <Text style={styles.breakdownLabel}>
                  Seat {seat.id} ({seat.type})
                </Text>
                <Text style={styles.breakdownValue}>₹{seat.price}</Text>
              </View>
            ))
          ) : (
            <View style={styles.breakdownItem}>
              <Text style={styles.breakdownLabel}>Ticket</Text>
              <Text style={styles.breakdownValue}>₹{bookingSummary.basePrice}</Text>
            </View>
          )}
          <View style={styles.divider} />
          <Text style={styles.note}>
            * All prices are in INR and include applicable taxes
          </Text>
        </Card>

        <View style={styles.buttonContainer}>
          <Button
            title="Proceed to Payment"
            onPress={() => navigation?.navigate('Payment', { amount: totalAfterDiscount })}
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
  bookingCard: {
    margin: spacing.lg,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.lg,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  label: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  value: {
    fontSize: 14,
    color: colors.text,
    fontWeight: '600',
  },
  subtotalLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  subtotalValue: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.md,
  },
  discountLabel: {
    fontSize: 14,
    color: colors.success,
    fontWeight: '600',
  },
  discountValue: {
    fontSize: 14,
    color: colors.success,
    fontWeight: 'bold',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
  },
  totalAmount: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.primary,
  },
  promoCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  promoInputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: spacing.md,
  },
  inputWrapper: {
    flex: 1,
  },
  promoInputLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    minHeight: 40,
    justifyContent: 'center',
    backgroundColor: colors.surface,
  },
  inputValue: {
    fontSize: 14,
    color: colors.text,
  },
  successMessage: {
    fontSize: 13,
    color: colors.success,
    fontWeight: '600',
    marginTop: spacing.md,
  },
  promoHint: {
    fontSize: 12,
    color: colors.textTertiary,
    marginTop: spacing.sm,
    fontStyle: 'italic',
  },
  breakdownCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  breakdownItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  breakdownLabel: {
    fontSize: 14,
    color: colors.text,
  },
  breakdownValue: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  note: {
    fontSize: 11,
    color: colors.textTertiary,
    fontStyle: 'italic',
  },
  buttonContainer: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
});
