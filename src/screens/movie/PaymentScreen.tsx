import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ScrollView,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { spacing, borderRadius } from '../../theme/colors';
import { useTheme } from '../../hooks/useTheme';
import { Card, Button, Chip, Icon } from '../../components';

interface PaymentScreenProps {
  navigation?: any;
  route?: any;
}

export const PaymentScreen: React.FC<PaymentScreenProps> = ({
  navigation,
  route,
}) => {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const amount = route?.params?.amount || 0;
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi' | 'wallet'>(
    'card',
  );
  const [isLoading, setIsLoading] = useState(false);
  const [cardDetails, setCardDetails] = useState({
    number: '',
    name: '',
    expiry: '',
    cvv: '',
  });

  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\D/g, '');
    const match = cleaned.match(/(\d{0,4})(\d{0,4})(\d{0,4})(\d{0,4})/);
    if (!match) return '';
    return [match[1], match[2], match[3], match[4]]
      .filter((x) => x)
      .join(' ')
      .trim();
  };

  const formatExpiry = (value: string) => {
    const cleaned = value.replace(/\D/g, '');
    if (cleaned.length >= 2) {
      return `${cleaned.slice(0, 2)}/${cleaned.slice(2, 4)}`;
    }
    return cleaned;
  };

  const handlePayment = async () => {
    setIsLoading(true);
    // Simulate payment processing
    setTimeout(() => {
      setIsLoading(false);
      navigation?.navigate('Confirmation', { amount, transactionId: 'TXN123456' });
    }, 2000);
  };

  const isCardValid =
    paymentMethod === 'card'
      ? cardDetails.number.replace(/\s/g, '').length === 16 &&
        cardDetails.name.trim() &&
        cardDetails.expiry.length === 5 &&
        cardDetails.cvv.length === 3
      : true;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation?.goBack()} style={styles.backButtonContainer}>
            <Icon name="arrow-back" size={20} color={colors.primary} />
            <Text style={styles.backButton}>Back</Text>
          </TouchableOpacity>
          <Text style={styles.screenTitle}>Payment</Text>
          <View style={{ width: 50 }} />
        </View>

        <Card style={styles.amountCard}>
          <Text style={styles.amountLabel}>Amount to Pay</Text>
          <Text style={styles.amountValue}>₹{amount}</Text>
        </Card>

        <View style={styles.methodSelector}>
          <Chip
            label="Card"
            selected={paymentMethod === 'card'}
            onPress={() => setPaymentMethod('card')}
          />
          <Chip
            label="UPI"
            selected={paymentMethod === 'upi'}
            onPress={() => setPaymentMethod('upi')}
          />
          <Chip
            label="Wallet"
            selected={paymentMethod === 'wallet'}
            onPress={() => setPaymentMethod('wallet')}
          />
        </View>

        {paymentMethod === 'card' && (
          <Card style={styles.formCard}>
            <Text style={styles.cardTitle}>Card Details</Text>

            <Text style={styles.fieldLabel}>Card Number</Text>
            <TextInput
              style={styles.input}
              placeholder="1234 5678 9012 3456"
              value={formatCardNumber(cardDetails.number)}
              onChangeText={(value) => {
                const cleaned = value.replace(/\D/g, '');
                setCardDetails({ ...cardDetails, number: cleaned });
              }}
              keyboardType="number-pad"
              maxLength={19}
            />

            <Text style={styles.fieldLabel}>Cardholder Name</Text>
            <TextInput
              style={styles.input}
              placeholder="John Doe"
              value={cardDetails.name}
              onChangeText={(value) =>
                setCardDetails({ ...cardDetails, name: value })
              }
            />

            <View style={styles.rowContainer}>
              <View style={styles.halfWidth}>
                <Text style={styles.fieldLabel}>Expiry</Text>
                <TextInput
                  style={styles.input}
                  placeholder="MM/YY"
                  value={formatExpiry(cardDetails.expiry)}
                  onChangeText={(value) => {
                    const cleaned = value.replace(/\D/g, '');
                    setCardDetails({ ...cardDetails, expiry: cleaned });
                  }}
                  keyboardType="number-pad"
                  maxLength={4}
                />
              </View>
              <View style={styles.halfWidth}>
                <Text style={styles.fieldLabel}>CVV</Text>
                <TextInput
                  style={styles.input}
                  placeholder="123"
                  value={cardDetails.cvv}
                  onChangeText={(value) => {
                    const cleaned = value.replace(/\D/g, '');
                    setCardDetails({
                      ...cardDetails,
                      cvv: cleaned.slice(0, 3),
                    });
                  }}
                  keyboardType="number-pad"
                  maxLength={3}
                  secureTextEntry
                />
              </View>
            </View>

            <View style={styles.disclaimer}>
              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <Icon name="lock" size={14} color={colors.success} style={{marginRight: 6}} />
                <Text style={styles.disclaimerText}>
                  Your card details are secure and encrypted
                </Text>
              </View>
            </View>
          </Card>
        )}

        {paymentMethod === 'upi' && (
          <Card style={styles.formCard}>
            <Text style={styles.cardTitle}>UPI Payment</Text>
            <Text style={styles.fieldLabel}>UPI ID</Text>
            <TextInput
              style={styles.input}
              placeholder="username@upi"
              keyboardType="email-address"
            />
            <Text style={styles.infoText}>
              You'll be redirected to your UPI app to complete the payment
            </Text>
          </Card>
        )}

        {paymentMethod === 'wallet' && (
          <Card style={styles.formCard}>
            <Text style={styles.cardTitle}>Wallet Balance</Text>
            <View style={styles.balanceContainer}>
              <Text style={styles.balanceLabel}>Available Balance</Text>
              <Text style={styles.balanceValue}>₹2,500</Text>
            </View>
            <Text style={styles.infoText}>
              {amount > 2500
                ? `Insufficient balance. Please add ₹${amount - 2500} to your wallet.`
                : 'You have sufficient balance to complete this transaction.'}
            </Text>
          </Card>
        )}

        <View style={styles.buttonContainer}>
          <Button
            title={`Pay ₹${amount}`}
            onPress={handlePayment}
            loading={isLoading}
            disabled={!isCardValid || isLoading}
          />
        </View>

        <Card style={styles.safetyCard}>
          <View style={{flexDirection: 'row', alignItems: 'center', marginBottom: spacing.md}}>
            <Icon name="credit-card" size={18} color={colors.text} style={{marginRight: 8}} />
            <Text style={styles.safetyTitle}>Payment Security</Text>
          </View>
          <Text style={styles.safetyText}>
            • PCI DSS compliant
          </Text>
          <Text style={styles.safetyText}>
            • SSL encrypted transactions
          </Text>
          <Text style={styles.safetyText}>
            • No personal data stored
          </Text>
        </Card>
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
  backButtonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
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
  amountCard: {
    marginHorizontal: spacing.lg,
    marginVertical: spacing.lg,
    backgroundColor: colors.primary + '10',
  },
  amountLabel: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  amountValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.primary,
  },
  methodSelector: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  formCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.lg,
  },
  fieldLabel: {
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
    paddingVertical: spacing.md,
    fontSize: 15,
    color: colors.text,
    marginBottom: spacing.lg,
    minHeight: 44,
  },
  rowContainer: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  halfWidth: {
    flex: 1,
  },
  disclaimer: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    marginTop: spacing.md,
  },
  disclaimerText: {
    fontSize: 12,
    color: colors.success,
    fontWeight: '500',
  },
  infoText: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: spacing.md,
    lineHeight: 18,
  },
  balanceContainer: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.lg,
    backgroundColor: colors.success + '10',
    borderRadius: borderRadius.md,
    marginBottom: spacing.lg,
  },
  balanceLabel: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  balanceValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.success,
  },
  buttonContainer: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  safetyCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.xxxl,
    borderLeftWidth: 3,
    borderLeftColor: colors.success,
  },
  safetyTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.md,
  },
  safetyText: {
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
});
