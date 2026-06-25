import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  FlatList } from 'react-native';
import { spacing, borderRadius } from '../../theme/colors';
import { useTheme } from '../../hooks/useTheme';
import { Card, Button, Badge, Icon } from '../../components';
import { mockEvents } from '../../data/mockEvents';

interface EventDetailScreenProps {
  navigation?: any;
  route?: any;
}

export const EventDetailScreen: React.FC<EventDetailScreenProps> = ({
  navigation,
  route,
}) => {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const eventId = route?.params?.eventId || '1';
  const event = mockEvents.find((e) => e.id === eventId) || mockEvents[0];
  const [quantities, setQuantities] = useState<{ [key: string]: number }>({});

  const incrementQuantity = (tierId: string) => {
    setQuantities({
      ...quantities,
      [tierId]: (quantities[tierId] || 0) + 1,
    });
  };

  const decrementQuantity = (tierId: string) => {
    if ((quantities[tierId] || 0) > 0) {
      setQuantities({
        ...quantities,
        [tierId]: quantities[tierId] - 1,
      });
    }
  };

  const totalAmount = event.ticketTiers.reduce((sum, tier) => {
    return sum + (tier.price * (quantities[tier.id] || 0));
  }, 0);

  const totalTickets = Object.values(quantities).reduce((sum, q) => sum + q, 0);

  const renderTicketTier = ({ item }: { item: typeof event.ticketTiers[0] }) => (
    <Card key={item.id} style={styles.tierCard}>
      <View style={styles.tierHeader}>
        <View>
          <Text style={styles.tierName}>{item.name}</Text>
          <Text style={styles.tierDescription}>{item.description}</Text>
        </View>
        <Badge
          label={`${item.availableQuantity} left`}
          variant={item.availableQuantity > 50 ? 'success' : 'warning'}
          size="sm"
        />
      </View>

      <View style={styles.tierContent}>
        <Text style={styles.tierPrice}>₹{item.price}</Text>
        <View style={styles.stepperContainer}>
          <TouchableOpacity
            style={styles.stepperButton}
            onPress={() => decrementQuantity(item.id)}
          >
            <Text style={styles.stepperText}>−</Text>
          </TouchableOpacity>
          <Text style={styles.stepperValue}>{quantities[item.id] || 0}</Text>
          <TouchableOpacity
            style={styles.stepperButton}
            onPress={() => incrementQuantity(item.id)}
            disabled={item.availableQuantity <= (quantities[item.id] || 0)}
          >
            <Text style={styles.stepperText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Card>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation?.goBack()}>
            <Text style={styles.backButton}>Back</Text>
          </TouchableOpacity>
          <Text style={styles.screenTitle}>{event.title}</Text>
          <View style={{ width: 50 }} />
        </View>

        <Card style={styles.eventCard}>
          <View style={styles.eventImage}>
            <Text style={styles.eventEmoji}>
              {event.category === 'Concerts'
                ? 'event'
                : event.category === 'Sports'
                ? 'star'
                : event.category === 'Comedy'
                ? 'movie'
                : event.category === 'Theatre'
                ? 'movie'
                : 'search'}
            </Text>
          </View>
        </Card>

        <View style={styles.eventDetails}>
          <Text style={styles.eventCategory}>{event.category}</Text>
          <View style={styles.detailsGrid}>
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Date</Text>
              <Text style={styles.detailValue}>{event.date}</Text>
            </View>
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Time</Text>
              <Text style={styles.detailValue}>{event.time}</Text>
            </View>
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Venue</Text>
              <Text style={styles.detailValue}>{event.venue}</Text>
            </View>
          </View>
        </View>

        <Card style={styles.descriptionCard}>
          <Text style={styles.sectionTitle}>About</Text>
          <Text style={styles.description}>{event.description}</Text>
        </Card>

        {event.performers.length > 0 && (
          <Card style={styles.performersCard}>
            <Text style={styles.sectionTitle}>Performers</Text>
            {event.performers.map((performer, index) => (
              <Text key={index} style={styles.performerName}>
                • {performer}
              </Text>
            ))}
          </Card>
        )}

        <View style={styles.venueSection}>
          <Card style={styles.venueCard}>
            <Text style={styles.sectionTitle}>Venue Map</Text>
            <View style={styles.mapPlaceholder}>
              <Icon name="location" size={24} color={colors.textSecondary} />
              <Text style={styles.mapPlaceholderText}>Venue Location</Text>
            </View>
          </Card>
        </View>

        <View style={styles.ticketsSection}>
          <Text style={styles.sectionTitle}>Select Tickets</Text>
          <FlatList
            data={event.ticketTiers}
            renderItem={renderTicketTier}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
            showsVerticalScrollIndicator={false}
          />
        </View>

        {totalTickets > 0 && (
          <Card style={styles.summaryCard}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Total Tickets</Text>
              <Text style={styles.summaryValue}>{totalTickets}</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.summaryRow}>
              <Text style={styles.totalLabel}>Total Amount</Text>
              <Text style={styles.totalPrice}>₹{totalAmount}</Text>
            </View>
          </Card>
        )}

        <View style={styles.buttonContainer}>
          <Button
            title={`Book Tickets - ₹${totalAmount}`}
            onPress={() =>
              navigation?.navigate('Review', { event, quantities, totalAmount })
            }
            disabled={totalTickets === 0}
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
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    flex: 1,
    marginLeft: spacing.md,
  },
  eventCard: {
    marginHorizontal: spacing.lg,
    marginVertical: spacing.lg,
    padding: 0,
    overflow: 'hidden',
  },
  eventImage: {
    height: 200,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  eventEmoji: {
    fontSize: 80,
  },
  eventDetails: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  eventCategory: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: spacing.md,
  },
  detailsGrid: {
    gap: spacing.md,
  },
  detailItem: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    backgroundColor: colors.background,
    borderRadius: borderRadius.md,
  },
  detailLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  detailValue: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
  },
  descriptionCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  performersCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.md,
  },
  description: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  performerName: {
    fontSize: 14,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  venueSection: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  venueCard: {
    width: '100%',
  },
  mapPlaceholder: {
    width: '100%',
    height: 200,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.border,
    borderStyle: 'dashed',
  },
  mapPlaceholderText: {
    fontSize: 24,
  },
  ticketsSection: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  tierCard: {
    marginBottom: spacing.md,
  },
  tierHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  tierName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  tierDescription: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  tierContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tierPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.primary,
  },
  stepperContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  stepperButton: {
    width: 32,
    height: 32,
    borderRadius: borderRadius.md,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepperText: {
    fontSize: 18,
    color: colors.background,
    fontWeight: 'bold',
  },
  stepperValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    minWidth: 30,
    textAlign: 'center',
  },
  summaryCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
  },
  summaryLabel: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.text,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
  },
  totalPrice: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.primary,
  },
  buttonContainer: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
});
