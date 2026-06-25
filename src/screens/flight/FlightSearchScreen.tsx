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
import { Card, Button, Chip, Icon } from '../../components';

interface FlightSearchScreenProps {
  navigation?: any;
}

const SAMPLE_AIRPORTS = [
  { code: 'BOM', name: 'Mumbai' },
  { code: 'DEL', name: 'Delhi' },
  { code: 'BLR', name: 'Bangalore' },
  { code: 'HYD', name: 'Hyderabad' },
  { code: 'NYC', name: 'New York' },
  { code: 'LON', name: 'London' },
];

export const FlightSearchScreen: React.FC<FlightSearchScreenProps> = ({
  navigation,
}) => {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const [fromAirport, setFromAirport] = useState('BOM');
  const [toAirport, setToAirport] = useState('DEL');
  const [departDate, setDepartDate] = useState('2026-06-25');
  const [returnDate, setReturnDate] = useState('');
  const [isRoundTrip, setIsRoundTrip] = useState(false);
  const [passengers, setPassengers] = useState(1);
  const [cabinClass, setCabinClass] = useState('economy');
  const [showFromModal, setShowFromModal] = useState(false);
  const [showToModal, setShowToModal] = useState(false);

  const handleSearch = () => {
    navigation?.navigate('FlightResults', {
      from: fromAirport,
      to: toAirport,
      departDate,
      returnDate: isRoundTrip ? returnDate : null,
      passengers,
      cabinClass,
    });
  };

  const renderAirportPicker = (
    title: string,
    airports: typeof SAMPLE_AIRPORTS,
    onSelect: (code: string) => void,
    onClose: () => void,
  ) => (
    <View style={styles.pickerContainer}>
      <Text style={styles.pickerTitle}>{title}</Text>
      <FlatList
        data={airports}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.airportItem}
            onPress={() => {
              onSelect(item.code);
              onClose();
            }}
          >
            <View>
              <Text style={styles.airportListCode}>{item.code}</Text>
              <Text style={styles.airportListName}>{item.name}</Text>
            </View>
          </TouchableOpacity>
        )}
        keyExtractor={(item) => item.code}
        scrollEnabled={false}
      />
    </View>
  );

  const fromAirportName = SAMPLE_AIRPORTS.find(
    (a) => a.code === fromAirport,
  )?.name;
  const toAirportName = SAMPLE_AIRPORTS.find(
    (a) => a.code === toAirport,
  )?.name;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.screenTitle}>Search Flights</Text>
        </View>

        <Card style={styles.searchCard}>
          <View style={styles.tripTypeContainer}>
            <TouchableOpacity
              style={[
                styles.tripTypeButton,
                !isRoundTrip && styles.tripTypeButtonActive,
              ]}
              onPress={() => setIsRoundTrip(false)}
            >
              <Text
                style={[
                  styles.tripTypeText,
                  !isRoundTrip && styles.tripTypeTextActive,
                ]}
              >
                One-way
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.tripTypeButton,
                isRoundTrip && styles.tripTypeButtonActive,
              ]}
              onPress={() => setIsRoundTrip(true)}
            >
              <Text
                style={[
                  styles.tripTypeText,
                  isRoundTrip && styles.tripTypeTextActive,
                ]}
              >
                Round Trip
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.divider} />

          <View style={styles.routeSection}>
            <TouchableOpacity
              style={styles.airportButton}
              onPress={() => setShowFromModal(true)}
            >
              <Text style={styles.airportLabel}>From</Text>
              <Text style={styles.airportCode}>{fromAirport}</Text>
              <Text style={styles.airportSmall}>{fromAirportName}</Text>
            </TouchableOpacity>

            <View style={styles.swapButton}>
              <Text style={styles.swapIcon}><Icon name="arrow-swap" size={22} color={colors.primary} /></Text>
            </View>

            <TouchableOpacity
              style={styles.airportButton}
              onPress={() => setShowToModal(true)}
            >
              <Text style={styles.airportLabel}>To</Text>
              <Text style={styles.airportCode}>{toAirport}</Text>
              <Text style={styles.airportSmall}>{toAirportName}</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.dateSection}>
            <TouchableOpacity style={styles.dateButton}>
              <Text style={styles.dateLabel}>Departure</Text>
              <Text style={styles.dateValue}>{departDate}</Text>
            </TouchableOpacity>

            {isRoundTrip && (
              <TouchableOpacity style={styles.dateButton}>
                <Text style={styles.dateLabel}>Return</Text>
                <Text style={styles.dateValue}>{returnDate || 'Select'}</Text>
              </TouchableOpacity>
            )}
          </View>

          <View style={styles.passengersSection}>
            <TouchableOpacity style={styles.passengerButton}>
              <Text style={styles.passengerLabel}>Passengers</Text>
              <Text style={styles.passengerValue}>{passengers}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.classButton}>
              <Text style={styles.classLabel}>Class</Text>
              <Text style={styles.classValue}>
                {cabinClass.charAt(0).toUpperCase() + cabinClass.slice(1)}
              </Text>
            </TouchableOpacity>
          </View>

          <Button
            title="Search Flights"
            onPress={handleSearch}
            style={styles.searchButton}
          />
        </Card>
      </ScrollView>

      <Modal
        visible={showFromModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowFromModal(false)}
      >
        <View style={styles.modalOverlay}>
          <Card style={styles.modal}>
            {renderAirportPicker(
              'Select From Airport',
              SAMPLE_AIRPORTS,
              setFromAirport,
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
            {renderAirportPicker(
              'Select To Airport',
              SAMPLE_AIRPORTS,
              setToAirport,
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
  tripTypeContainer: {
    flexDirection: 'row',
    marginBottom: spacing.lg,
  },
  tripTypeButton: {
    flex: 1,
    paddingVertical: spacing.md,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: colors.border,
  },
  tripTypeButtonActive: {
    borderBottomColor: colors.primary,
  },
  tripTypeText: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.textSecondary,
  },
  tripTypeTextActive: {
    color: colors.primary,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.md,
  },
  routeSection: {
    marginBottom: spacing.lg,
  },
  airportButton: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    marginBottom: spacing.md,
    minHeight: 60,
    justifyContent: 'space-between',
  },
  airportLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  airportCode: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
  },
  airportSmall: {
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
  dateSection: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  dateButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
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
  passengersSection: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  passengerButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    minHeight: 50,
    justifyContent: 'center',
  },
  passengerLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  passengerValue: {
    fontSize: 16,
    color: colors.text,
    fontWeight: 'bold',
  },
  classButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    minHeight: 50,
    justifyContent: 'center',
  },
  classLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  classValue: {
    fontSize: 16,
    color: colors.text,
    fontWeight: 'bold',
  },
  searchButton: {
    marginTop: spacing.md,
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
  airportItem: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    minHeight: 50,
    justifyContent: 'center',
  },
  airportListCode: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
  },
  airportListName: {
    fontSize: 13,
    color: colors.textSecondary,
  },
});
