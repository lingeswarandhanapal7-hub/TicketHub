import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Modal,
  FlatList } from 'react-native';
import { spacing, borderRadius } from '../../theme/colors';
import { useTheme } from '../../hooks/useTheme';
import { Card, Button, Badge, Chip } from '../../components';
import { mockTrains } from '../../data/mockTrains';

interface TrainSearchScreenProps {
  navigation?: any;
}

const SAMPLE_STATIONS = [
  { code: 'CSTM', name: 'Mumbai Central' },
  { code: 'BCT', name: 'Bombay Central' },
  { code: 'NDLS', name: 'New Delhi' },
  { code: 'DEL', name: 'Delhi' },
  { code: 'BBS', name: 'Bhubaneswar' },
  { code: 'BLR', name: 'Bangalore' },
];

export const TrainSearchScreen: React.FC<TrainSearchScreenProps> = ({
  navigation,
}) => {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const [fromStation, setFromStation] = useState('CSTM');
  const [toStation, setToStation] = useState('NDLS');
  const [date, setDate] = useState('2026-06-25');
  const [showFromModal, setShowFromModal] = useState(false);
  const [showToModal, setShowToModal] = useState(false);

  const handleSearch = () => {
    navigation?.navigate('TrainResults', {
      from: fromStation,
      to: toStation,
      date,
    });
  };

  const renderStationPicker = (
    title: string,
    stations: typeof SAMPLE_STATIONS,
    onSelect: (code: string) => void,
    onClose: () => void,
  ) => (
    <View style={styles.pickerContainer}>
      <Text style={styles.pickerTitle}>{title}</Text>
      <FlatList
        data={stations}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.stationItem}
            onPress={() => {
              onSelect(item.code);
              onClose();
            }}
          >
            <View>
              <Text style={styles.stationListCode}>{item.code}</Text>
              <Text style={styles.stationListName}>{item.name}</Text>
            </View>
          </TouchableOpacity>
        )}
        keyExtractor={(item) => item.code}
        scrollEnabled={false}
      />
    </View>
  );

  const fromStationName = SAMPLE_STATIONS.find(
    (s) => s.code === fromStation,
  )?.name;
  const toStationName = SAMPLE_STATIONS.find(
    (s) => s.code === toStation,
  )?.name;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.screenTitle}>Search Trains</Text>
        </View>

        <Card style={styles.searchCard}>
          <View style={styles.routeSection}>
            <TouchableOpacity
              style={styles.stationButton}
              onPress={() => setShowFromModal(true)}
            >
              <Text style={styles.stationLabel}>From Station</Text>
              <Text style={styles.stationCode}>{fromStation}</Text>
              <Text style={styles.stationSmall}>{fromStationName}</Text>
            </TouchableOpacity>

            <View style={styles.swapButton}>
              <Text style={styles.swapIcon}>⇅</Text>
            </View>

            <TouchableOpacity
              style={styles.stationButton}
              onPress={() => setShowToModal(true)}
            >
              <Text style={styles.stationLabel}>To Station</Text>
              <Text style={styles.stationCode}>{toStation}</Text>
              <Text style={styles.stationSmall}>{toStationName}</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.dateButton}>
            <Text style={styles.dateLabel}>Date of Journey</Text>
            <Text style={styles.dateValue}>{date}</Text>
          </TouchableOpacity>

          <Button
            title="Search Trains"
            onPress={handleSearch}
            style={styles.searchButton}
          />
        </Card>

        <View style={styles.tipsSection}>
          <Text style={styles.tipsTitle}>💡 Travel Tips</Text>
          <Text style={styles.tipText}>
            • Tatkal tickets are available 24 hours before journey
          </Text>
          <Text style={styles.tipText}>
            • Premium Tatkal has same availability as Tatkal
          </Text>
          <Text style={styles.tipText}>
            • Booking opens 120 days in advance
          </Text>
        </View>
      </ScrollView>

      <Modal
        visible={showFromModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowFromModal(false)}
      >
        <View style={styles.modalOverlay}>
          <Card style={styles.modal}>
            {renderStationPicker(
              'Select From Station',
              SAMPLE_STATIONS,
              setFromStation,
              () => setShowFromModal(false),
            )}
          </Card>
        </View>
      </Modal>

      <Modal
        visible={showToModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowToModal(false)}
      >
        <View style={styles.modalOverlay}>
          <Card style={styles.modal}>
            {renderStationPicker(
              'Select To Station',
              SAMPLE_STATIONS,
              setToStation,
              () => setShowToModal(false),
            )}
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
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    backgroundColor: colors.background,
  },
  screenTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
  },
  searchCard: {
    margin: spacing.lg,
  },
  routeSection: {
    marginBottom: spacing.lg,
  },
  stationButton: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    marginBottom: spacing.md,
    minHeight: 60,
    justifyContent: 'space-between',
  },
  stationLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  stationCode: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
  },
  stationSmall: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  swapButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: spacing.sm,
    alignSelf: 'center',
    marginBottom: spacing.md,
  },
  swapIcon: {
    fontSize: 20,
    color: colors.background,
  },
  dateButton: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    marginBottom: spacing.lg,
    minHeight: 50,
    justifyContent: 'center',
  },
  dateLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  dateValue: {
    fontSize: 16,
    color: colors.text,
    fontWeight: 'bold',
  },
  searchButton: {
    marginTop: spacing.md,
  },
  tipsSection: {
    marginHorizontal: spacing.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.lg,
    backgroundColor: colors.background,
    borderRadius: borderRadius.md,
    borderLeftWidth: 3,
    borderLeftColor: colors.warning,
  },
  tipsTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.md,
  },
  tipText: {
    fontSize: 12,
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
  modal: {
    width: '100%',
    maxHeight: 400,
  },
  pickerContainer: {
    maxHeight: 350,
  },
  pickerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.lg,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  stationItem: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    minHeight: 50,
    justifyContent: 'center',
  },
  stationListCode: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
  },
  stationListName: {
    fontSize: 13,
    color: colors.textSecondary,
  },
});
