import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Modal } from 'react-native';
import { spacing, borderRadius } from '../../theme/colors';
import { useTheme } from '../../hooks/useTheme';
import { Card, Button, Badge, Chip, Icon } from '../../components';
import { mockBuses } from '../../data/mockBuses';

interface BusResultsScreenProps {
  navigation?: any;
  route?: any;
}

export const BusResultsScreen: React.FC<BusResultsScreenProps> = ({
  navigation,
  route,
}) => {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const [sortBy, setSortBy] = useState('price');
  const [showSortModal, setShowSortModal] = useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);

  const renderBus = ({ item }: { item: typeof mockBuses[0] }) => (
    <TouchableOpacity
      onPress={() =>
        navigation?.navigate('BusSeats', { busId: item.id })
      }
      activeOpacity={0.7}
    >
      <Card style={styles.busCard}>
        <View style={styles.busHeader}>
          <View style={styles.busHeaderLeft}>
            <Text style={styles.operatorName}>{item.operatorName}</Text>
            <View style={styles.ratingContainer}>
              <Text style={styles.ratingIcon}><Icon name="star" size={22} color={colors.primary} /></Text>
              <Text style={styles.ratingText}>{item.rating}</Text>
            </View>
          </View>
          <Badge
            label={`${item.availableSeats} seats`}
            variant={
              item.availableSeats > 20
                ? 'success'
                : item.availableSeats > 10
                ? 'warning'
                : 'error'
            }
            size="sm"
          />
        </View>

        <View style={styles.timeContainer}>
          <View style={styles.timeSection}>
            <Text style={styles.time}>{item.departureTime}</Text>
            <Text style={styles.cityLabel}>Departure</Text>
          </View>

          <View style={styles.durationContainer}>
            <View style={styles.durationLine} />
            <Text style={styles.duration}>{item.duration}</Text>
          </View>

          <View style={styles.timeSection}>
            <Text style={styles.time}>{item.arrivalTime}</Text>
            <Text style={styles.cityLabel}>Arrival</Text>
          </View>
        </View>

        <View style={styles.busTypeContainer}>
          <Badge label={item.busType} variant="primary" size="sm" />
        </View>

        <View style={styles.amenitiesContainer}>
          {item.amenities.slice(0, 2).map((amenity, index) => (
            <Text key={index} style={styles.amenityText}>
              • {amenity}
            </Text>
          ))}
        </View>

        <View style={styles.priceContainer}>
          <Text style={styles.priceLabel}>Price per seat</Text>
          <Text style={styles.price}>₹{item.price}</Text>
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
        <Text style={styles.screenTitle}>Bus Results</Text>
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
        <View style={styles.resultCount}>
          <Text style={styles.resultCountText}>{mockBuses.length} Results</Text>
        </View>
      </View>

      <FlatList
        data={mockBuses}
        renderItem={renderBus}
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
              { label: 'Rating', value: 'rating' },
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
            <Text style={styles.filterSubtitle}>Bus Type</Text>
            <View style={styles.filterChips}>
              <Chip label="AC" selected onPress={() => {}} />
              <Chip label="Sleeper" onPress={() => {}} />
              <Chip label="Luxury" onPress={() => {}} />
            </View>
            <Text style={styles.filterSubtitle}>Rating</Text>
            <View style={styles.filterChips}>
              <Chip label="4.5+" onPress={() => {}} />
              <Chip label="4.0+" onPress={() => {}} />
              <Chip label="3.5+" onPress={() => {}} />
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
    justifyContent: 'space-between',
    alignItems: 'center',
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
  resultCount: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  resultCountText: {
    fontSize: 13,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  listContainer: {
    padding: spacing.lg,
  },
  busCard: {
    marginBottom: spacing.lg,
  },
  busHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.lg,
  },
  busHeaderLeft: {
    flex: 1,
  },
  operatorName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingIcon: {
    fontSize: 14,
    marginRight: spacing.xs,
  },
  ratingText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: colors.primary,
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
  cityLabel: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  durationContainer: {
    flex: 1,
    alignItems: 'center',
  },
  durationLine: {
    width: 30,
    height: 2,
    backgroundColor: colors.primary,
    marginBottom: spacing.xs,
  },
  duration: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  busTypeContainer: {
    marginBottom: spacing.md,
  },
  amenitiesContainer: {
    marginBottom: spacing.lg,
  },
  amenityText: {
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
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
