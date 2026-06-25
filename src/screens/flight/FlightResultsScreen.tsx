import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet,
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Modal } from 'react-native';
import { spacing, borderRadius } from '../../theme/colors';
import { useTheme } from '../../hooks/useTheme';
import { Card, Button, Badge, Chip, Icon } from '../../components';
import { mockFlights } from '../../data/mockFlights';

interface FlightResultsScreenProps {
  navigation?: any;
  route?: any;
}

export const FlightResultsScreen: React.FC<FlightResultsScreenProps> = ({
  navigation,
  route,
}) => {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const [sortBy, setSortBy] = useState('price');
  const [showSortModal, setShowSortModal] = useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);

  const renderFlight = ({ item }: { item: typeof mockFlights[0] }) => (
    <TouchableOpacity
      onPress={() =>
        navigation?.navigate('PassengerDetails', { flightId: item.id })
      }
      activeOpacity={0.7}
    >
      <Card style={styles.flightCard}>
        <View style={styles.flightHeader}>
          <Text style={styles.airline}>{item.airline}</Text>
          <Badge
            label={item.cabin}
            variant={
              item.cabin === 'economy'
                ? 'primary'
                : item.cabin === 'premium'
                ? 'secondary'
                : 'success'
            }
            size="sm"
          />
        </View>

        <View style={styles.flightNumber}>
          <Text style={styles.flightNumberText}>{item.flightNumber}</Text>
        </View>

        <View style={styles.timeContainer}>
          <View style={styles.timeSection}>
            <Text style={styles.time}>{item.departureTime}</Text>
            <Text style={styles.label}>Departure</Text>
          </View>

          <View style={styles.durationContainer}>
            <Text style={styles.duration}>{item.duration}</Text>
            <View style={styles.durationLine} />
            <Text style={styles.stops}>
              {item.stops === 0 ? 'Non-stop' : `${item.stops} Stop`}
            </Text>
          </View>

          <View style={styles.timeSection}>
            <Text style={styles.time}>{item.arrivalTime}</Text>
            <Text style={styles.label}>Arrival</Text>
          </View>
        </View>

        <View style={styles.priceContainer}>
          <Text style={styles.priceLabel}>Price per person</Text>
          <Text style={styles.price}>₹{item.price}</Text>
          <Badge
            label={`${item.availableSeats} seats`}
            variant={item.availableSeats > 50 ? 'success' : 'warning'}
            size="sm"
          />
        </View>
      </Card>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation?.goBack()}>
          <Text style={styles.backButton}>Back</Text>
        </TouchableOpacity>
        <Text style={styles.screenTitle}>Flight Results</Text>
        <View style={{ width: 50 }} />
      </View>

      <View style={styles.toolbar}>
        <TouchableOpacity
          style={styles.toolbarButton}
          onPress={() => setShowSortModal(true)}
        >
          <Text style={styles.toolbarIcon}><Icon name="arrow-swap" size={22} color={colors.primary} /></Text>
          <Text style={styles.toolbarLabel}>Sort</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.toolbarButton}
          onPress={() => setShowFilterModal(true)}
        >
          <Text style={styles.toolbarIcon}><Icon name="settings" size={22} color={colors.primary} /></Text>
          <Text style={styles.toolbarLabel}>Filter</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={mockFlights}
        renderItem={renderFlight}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />

      <Modal
        visible={showSortModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowSortModal(false)}
      >
        <View style={styles.modalOverlay}>
          <Card style={styles.sortModal}>
            <Text style={styles.modalTitle}>Sort By</Text>
            {[
              { label: 'Price: Low to High', value: 'price' },
              { label: 'Price: High to Low', value: 'priceDes' },
              { label: 'Departure Time', value: 'departure' },
              { label: 'Duration', value: 'duration' },
              { label: 'Most Convenient', value: 'convenient' },
            ].map((option) => (
              <TouchableOpacity
                key={option.value}
                style={styles.sortOption}
                onPress={() => {
                  setSortBy(option.value);
                  setShowSortModal(false);
                }}
              >
                <Text
                  style={[
                    styles.sortOptionText,
                    sortBy === option.value && styles.sortOptionTextActive,
                  ]}
                >
                  {option.label}
                </Text>
                {sortBy === option.value && (
                  <Text style={styles.checkmark}><Icon name="checkmark" size={22} color={colors.primary} /></Text>
                )}
              </TouchableOpacity>
            ))}
          </Card>
        </View>
      </Modal>

      <Modal
        visible={showFilterModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowFilterModal(false)}
      >
        <View style={styles.modalOverlay}>
          <Card style={styles.filterModal}>
            <Text style={styles.modalTitle}>Filter</Text>
            <Text style={styles.filterSubtitle}>Cabin Class</Text>
            <View style={styles.filterChips}>
              <Chip label="Economy" selected onPress={() => {}} />
              <Chip label="Premium" onPress={() => {}} />
              <Chip label="Business" onPress={() => {}} />
            </View>
            <Text style={styles.filterSubtitle}>Stops</Text>
            <View style={styles.filterChips}>
              <Chip label="Non-stop" selected onPress={() => {}} />
              <Chip label="1 Stop" onPress={() => {}} />
              <Chip label="2+ Stops" onPress={() => {}} />
            </View>
            <Button
              title="Apply Filters"
              onPress={() => setShowFilterModal(false)}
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
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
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
  toolbar: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.background,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  toolbarButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    minHeight: 36,
  },
  toolbarIcon: {
    fontSize: 16,
    marginRight: spacing.xs,
  },
  toolbarLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text,
  },
  listContainer: {
    padding: spacing.lg,
  },
  flightCard: {
    marginBottom: spacing.lg,
  },
  flightHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  airline: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
  },
  flightNumber: {
    marginBottom: spacing.lg,
  },
  flightNumberText: {
    fontSize: 13,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
    paddingBottom: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  timeSection: {
    flex: 1,
  },
  time: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  label: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  durationContainer: {
    flex: 1,
    alignItems: 'center',
  },
  duration: {
    fontSize: 13,
    color: colors.textSecondary,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  durationLine: {
    width: 30,
    height: 2,
    backgroundColor: colors.primary,
    marginVertical: spacing.xs,
  },
  stops: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  priceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceLabel: {
    fontSize: 13,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  price: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.primary,
    flex: 1,
    textAlign: 'right',
    marginRight: spacing.md,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
  },
  sortModal: {
    width: '100%',
  },
  filterModal: {
    width: '100%',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.lg,
  },
  sortOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    minHeight: 44,
  },
  sortOptionText: {
    fontSize: 15,
    color: colors.text,
  },
  sortOptionTextActive: {
    fontWeight: 'bold',
    color: colors.primary,
  },
  checkmark: {
    fontSize: 18,
    color: colors.primary,
  },
  filterSubtitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: spacing.lg,
    marginBottom: spacing.md,
  },
  filterChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: spacing.md,
  },
});
