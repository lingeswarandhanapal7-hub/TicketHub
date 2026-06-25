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
import { mockTrains } from '../../data/mockTrains';

interface TrainResultsScreenProps {
  navigation?: any;
  route?: any;
}

export const TrainResultsScreen: React.FC<TrainResultsScreenProps> = ({
  navigation,
  route,
}) => {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const [sortBy, setSortBy] = useState('price');
  const [showSortModal, setShowSortModal] = useState(false);

  const renderTrain = ({ item }: { item: typeof mockTrains[0] }) => (
    <TouchableOpacity
      onPress={() =>
        navigation?.navigate('TrainClassSelection', { trainId: item.id })
      }
      activeOpacity={0.7}
    >
      <Card style={styles.trainCard}>
        <View style={styles.trainHeader}>
          <View>
            <Text style={styles.trainName}>{item.trainName}</Text>
            <Text style={styles.trainNumber}>#{item.trainNumber}</Text>
          </View>
        </View>

        <View style={styles.timeContainer}>
          <View style={styles.timeSection}>
            <Text style={styles.time}>{item.departureTime}</Text>
            <Text style={styles.label}>Departure</Text>
          </View>

          <View style={styles.durationContainer}>
            <Text style={styles.duration}>{item.duration}</Text>
            <View style={styles.durationLine} />
          </View>

          <View style={styles.timeSection}>
            <Text style={styles.time}>{item.arrivalTime}</Text>
            <Text style={styles.label}>Arrival</Text>
          </View>
        </View>

        <View style={styles.classesContainer}>
          {item.classes.map((trainClass, index) => (
            <Card key={index} style={styles.classCard}>
              <View style={styles.classHeader}>
                <Text style={styles.className}>{trainClass.type}</Text>
                <Badge
                  label={`${trainClass.availableSeats} available`}
                  variant={
                    trainClass.availableSeats > 10 ? 'success' : 'warning'
                  }
                  size="sm"
                />
              </View>
              <View style={styles.classDetails}>
                <Text style={styles.quotaText}>
                  Quota: {trainClass.quota}
                </Text>
                <Text style={styles.priceText}>₹{trainClass.price}</Text>
              </View>
            </Card>
          ))}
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
        <Text style={styles.screenTitle}>Train Results</Text>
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
      </View>

      <FlatList
        data={mockTrains}
        renderItem={renderTrain}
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
  trainCard: {
    marginBottom: spacing.lg,
  },
  trainHeader: {
    marginBottom: spacing.lg,
  },
  trainName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  trainNumber: {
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
  },
  classesContainer: {
    gap: spacing.sm,
  },
  classCard: {
    padding: spacing.md,
  },
  classHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  className: {
    fontSize: 15,
    fontWeight: 'bold',
    color: colors.text,
  },
  classDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  quotaText: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  priceText: {
    fontSize: 16,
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
});
