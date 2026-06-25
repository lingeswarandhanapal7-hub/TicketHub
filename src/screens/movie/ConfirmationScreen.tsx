import React, { useEffect, useRef } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ScrollView,
  StyleSheet,
  View,
  Text,
  Image,
  Animated,
  Alert,
} from 'react-native';
import { spacing, borderRadius } from '../../theme/colors';
import { useTheme } from '../../hooks/useTheme';
import { Card, Button, Icon } from '../../components';

interface ConfirmationScreenProps {
  navigation?: any;
  route?: any;
}

export const ConfirmationScreen: React.FC<ConfirmationScreenProps> = ({
  navigation,
  route,
}) => {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const amount = route?.params?.amount || 4500;
  const transactionId = route?.params?.transactionId || 'TXN123456';
  const scaleAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      speed: 8,
      bounciness: 10,
    }).start();
  }, [scaleAnim]);

  const handleShare = () => {
    // Handle share logic
    Alert.alert('Success', 'Shared to messaging app');
  };

  const handleAddToWallet = () => {
    // Handle add to wallet logic
    Alert.alert('Success', 'Ticket added to wallet');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.screenTitle}>Booking Confirmed!</Text>
        </View>

        <View style={styles.checkmarkContainer}>
          <Animated.View
            style={[
              styles.checkmark,
              {
                transform: [
                  {
                    scale: scaleAnim,
                  },
                ],
              },
            ]}
          >
            <Icon name="checkmark" size={48} color={colors.background} />
          </Animated.View>
        </View>

        <Card style={styles.confirmationCard}>
          <Text style={styles.confirmationTitle}>Payment Successful</Text>
          <Text style={styles.confirmationAmount}>₹{amount}</Text>
          <Text style={styles.transactionId}>Transaction ID: {transactionId}</Text>
        </Card>

        <Card style={styles.ticketCard}>
          <Text style={styles.ticketTitle}>Your Ticket</Text>
          <View style={styles.qrCodeContainer}>
            <Image
              source={{ uri: 'https://via.placeholder.com/200?text=QR+Code' }}
              style={styles.qrCode}
            />
          </View>
          <Text style={styles.qrCodeLabel}>Scan this QR code at the venue</Text>

          <View style={styles.ticketDetails}>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Booking ID</Text>
              <Text style={styles.detailValue}>BK001</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Event</Text>
              <Text style={styles.detailValue}>Dune: Part Two</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Date & Time</Text>
              <Text style={styles.detailValue}>25 Jun, 2026 at 19:30</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Venue</Text>
              <Text style={styles.detailValue}>PVR Cinemas, Mumbai</Text>
            </View>
          </View>
        </Card>

        <Card style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Summary</Text>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>1 Ticket</Text>
            <Text style={styles.summaryValue}>₹{amount}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.summaryRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>₹{amount}</Text>
          </View>
        </Card>

        <Card style={styles.infoCard}>
          <Text style={styles.infoTitle}>What's Next?</Text>
          <Text style={styles.infoText}>
            • Check your email for booking confirmation and ticket details
          </Text>
          <Text style={styles.infoText}>
            • Download the ticket or add it to your wallet for quick access
          </Text>
          <Text style={styles.infoText}>
            • Arrive 15 minutes early on the event day
          </Text>
        </Card>

        <View style={styles.actionButtons}>
          <Button
            title="Share Ticket"
            onPress={handleShare}
            variant="secondary"
            style={styles.secondaryButton}
          />
          <Button
            title="Add to Wallet"
            onPress={handleAddToWallet}
            variant="secondary"
            style={styles.secondaryButton}
          />
        </View>

        <View style={styles.buttonContainer}>
          <Button
            title="Back to Home"
            onPress={() => navigation?.navigate('Home')}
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
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    backgroundColor: colors.background,
  },
  screenTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.success,
    textAlign: 'center',
  },
  checkmarkContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing.xxxl,
  },
  checkmark: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.success,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmarkIcon: {
    fontSize: 60,
    color: colors.background,
    fontWeight: 'bold',
  },
  confirmationCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    backgroundColor: colors.success + '10',
  },
  confirmationTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.success,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  confirmationAmount: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.success,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  transactionId: {
    fontSize: 13,
    color: colors.textSecondary,
    textAlign: 'center',
    fontFamily: 'monospace',
  },
  ticketCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  ticketTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.lg,
  },
  qrCodeContainer: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  qrCode: {
    width: 150,
    height: 150,
    borderRadius: borderRadius.md,
  },
  qrCodeLabel: {
    fontSize: 13,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  ticketDetails: {
    paddingVertical: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  detailLabel: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  detailValue: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text,
    textAlign: 'right',
    flex: 1,
    marginLeft: spacing.lg,
  },
  summaryCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  summaryTitle: {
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
  summaryLabel: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.md,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
  },
  totalValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.success,
  },
  infoCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    borderLeftWidth: 3,
    borderLeftColor: colors.primary,
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.md,
  },
  infoText: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
    lineHeight: 18,
  },
  actionButtons: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    gap: spacing.md,
  },
  secondaryButton: {
    marginBottom: spacing.sm,
  },
  buttonContainer: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
});
