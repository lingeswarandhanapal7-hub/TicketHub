import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Modal,
  Image } from 'react-native';
import { spacing, borderRadius, shadows } from '../theme/colors';
import { useTheme } from '../hooks/useTheme';
import { Card, Button, Badge } from '../components';
import { mockTickets } from '../data/mockTickets';

interface BookingDetailScreenProps {
  navigation?: any;
  route?: any;
}

export const BookingDetailScreen: React.FC<BookingDetailScreenProps> = ({
  navigation,
  route,
}) => {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const ticketId = route?.params?.ticketId || '1';
  const ticket = mockTickets.find((t) => t.id === ticketId) || mockTickets[0];
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);

  const handleCancel = () => {
    setShowCancelModal(false);
    // Handle cancellation logic
    navigation?.navigate('MyTickets');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation?.goBack()}>
            <Text style={styles.backButton}>Back</Text>
          </TouchableOpacity>
          <Text style={styles.screenTitle}>Booking Details</Text>
          <View style={{ width: 50 }} />
        </View>

        <View style={styles.statusContainer}>
          <Badge
            label={ticket.status === 'completed' ? 'Completed' : 'Upcoming'}
            variant={ticket.status === 'completed' ? 'success' : 'primary'}
          />
          <Text style={styles.confirmationNumber}>
            Confirmation: {ticket.confirmationNumber}
          </Text>
        </View>

        <Card style={styles.ticketCard}>
          <Text style={styles.ticketTitle}>{ticket.title}</Text>
          <Text style={styles.bookingId}>{ticket.bookingId}</Text>

          <View style={styles.divider} />

          <View style={styles.detailsGrid}>
            <View style={styles.detailColumn}>
              <Text style={styles.detailLabel}>Date</Text>
              <Text style={styles.detailValue}>{ticket.date}</Text>
            </View>
            <View style={styles.detailColumn}>
              <Text style={styles.detailLabel}>Time</Text>
              <Text style={styles.detailValue}>{ticket.time}</Text>
            </View>
          </View>

          <View style={styles.detailsGrid}>
            <View style={styles.detailColumn}>
              <Text style={styles.detailLabel}>Location</Text>
              <Text style={styles.detailValue}>{ticket.location}</Text>
            </View>
            <View style={styles.detailColumn}>
              <Text style={styles.detailLabel}>Type</Text>
              <Text style={styles.detailValue}>
                {ticket.type.charAt(0).toUpperCase() + ticket.type.slice(1)}
              </Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.qrSection}>
            <Text style={styles.qrLabel}>QR Code</Text>
            <View style={styles.qrPlaceholder}>
              <Image
                source={{ uri: 'https://via.placeholder.com/200?text=QR+Code' }}
                style={styles.qrImage}
              />
            </View>
            <Text style={styles.qrCode}>{ticket.qrCode}</Text>
          </View>

          <View style={styles.priceContainer}>
            <Text style={styles.priceLabel}>Total Price</Text>
            <Text style={styles.priceValue}>₹{ticket.price}</Text>
          </View>
        </Card>

        <View style={styles.buttonContainer}>
          <Button
            title="Download Ticket"
            onPress={() => {}}
            variant="primary"
            style={styles.button}
          />
          <Button
            title="Share"
            onPress={() => setShowShareMenu(true)}
            variant="secondary"
            style={styles.button}
          />
        </View>

        {ticket.status === 'upcoming' && (
          <View style={styles.buttonContainer}>
            <Button
              title="Cancel Booking"
              onPress={() => setShowCancelModal(true)}
              variant="danger"
              style={styles.button}
            />
          </View>
        )}

        <View style={styles.infoSection}>
          <Text style={styles.infoTitle}>Important Information</Text>
          <Text style={styles.infoText}>
            • Please arrive at least 30 minutes before the scheduled time
          </Text>
          <Text style={styles.infoText}>
            • Carry a valid government-issued ID for verification
          </Text>
          <Text style={styles.infoText}>
            • This ticket is non-transferable
          </Text>
          <Text style={styles.infoText}>
            • Cancellation is allowed up to 24 hours before the event
          </Text>
        </View>
      </ScrollView>

      <Modal
        visible={showCancelModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowCancelModal(false)}
      >
        <View style={styles.modalOverlay}>
          <Card style={styles.confirmationModal}>
            <Text style={styles.modalTitle}>Cancel Booking?</Text>
            <Text style={styles.modalMessage}>
              Are you sure you want to cancel this booking? A refund will be
              processed within 3-5 business days.
            </Text>
            <View style={styles.modalButtonContainer}>
              <Button
                title="Keep Booking"
                onPress={() => setShowCancelModal(false)}
                variant="outline"
                style={styles.modalButton}
              />
              <Button
                title="Cancel Booking"
                onPress={handleCancel}
                variant="danger"
                style={styles.modalButton}
              />
            </View>
          </Card>
        </View>
      </Modal>

      <Modal
        visible={showShareMenu}
        transparent
        animationType="fade"
        onRequestClose={() => setShowShareMenu(false)}
      >
        <View style={styles.modalOverlay}>
          <Card style={styles.shareModal}>
            <Text style={styles.modalTitle}>Share Ticket</Text>
            <TouchableOpacity style={styles.shareOption}>
              <Text style={styles.shareOptionText}>SMS</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.shareOption}>
              <Text style={styles.shareOptionText}>Email</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.shareOption}>
              <Text style={styles.shareOptionText}>WhatsApp</Text>
            </TouchableOpacity>
            <Button
              title="Close"
              onPress={() => setShowShareMenu(false)}
              variant="outline"
            />
          </Card>
        </View>
      </Modal>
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
  statusContainer: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.background,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  confirmationNumber: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: spacing.sm,
    fontWeight: '500',
  },
  ticketCard: {
    margin: spacing.lg,
  },
  ticketTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.sm,
  },
  bookingId: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.md,
  },
  detailsGrid: {
    flexDirection: 'row',
    marginBottom: spacing.md,
  },
  detailColumn: {
    flex: 1,
  },
  detailLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '500',
    marginBottom: spacing.xs,
  },
  detailValue: {
    fontSize: 16,
    color: colors.text,
    fontWeight: '600',
  },
  qrSection: {
    alignItems: 'center',
    marginVertical: spacing.lg,
  },
  qrLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.md,
  },
  qrPlaceholder: {
    width: 150,
    height: 150,
    borderRadius: borderRadius.md,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
    ...shadows.md,
  },
  qrImage: {
    width: 140,
    height: 140,
    borderRadius: borderRadius.md,
  },
  qrCode: {
    fontSize: 12,
    color: colors.textSecondary,
    fontFamily: 'monospace',
  },
  priceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  priceLabel: {
    fontSize: 16,
    color: colors.text,
    fontWeight: '600',
  },
  priceValue: {
    fontSize: 24,
    color: colors.primary,
    fontWeight: 'bold',
  },
  buttonContainer: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  button: {
    marginBottom: spacing.sm,
  },
  infoSection: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.xxxl,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.lg,
    backgroundColor: colors.background,
    borderRadius: borderRadius.md,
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
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
  },
  confirmationModal: {
    width: '100%',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.md,
  },
  modalMessage: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: spacing.lg,
    lineHeight: 20,
  },
  modalButtonContainer: {
    marginTop: spacing.lg,
  },
  modalButton: {
    marginBottom: spacing.sm,
  },
  shareModal: {
    width: '100%',
  },
  shareOption: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    minHeight: 44,
    justifyContent: 'center',
  },
  shareOptionText: {
    fontSize: 16,
    color: colors.text,
    fontWeight: '500',
  },
});
