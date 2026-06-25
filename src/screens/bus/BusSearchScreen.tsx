import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ScrollView,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Modal,
  FlatList,
  TextInput,
} from 'react-native';
import { spacing, borderRadius } from '../../theme/colors';
import { useTheme } from '../../hooks/useTheme';
import { Card, Button, Chip } from '../../components';

interface BusSearchScreenProps {
  navigation?: any;
}

const SAMPLE_CITIES = [
  'Mumbai',
  'Delhi',
  'Bangalore',
  'Hyderabad',
  'Pune',
  'Kolkata',
];

export const BusSearchScreen: React.FC<BusSearchScreenProps> = ({
  navigation,
}) => {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const [fromCity, setFromCity] = useState('Mumbai');
  const [toCity, setToCity] = useState('Delhi');
  const [date, setDate] = useState('2026-06-25');
  const [returnDate, setReturnDate] = useState('');
  const [isRoundTrip, setIsRoundTrip] = useState(false);
  const [showFromModal, setShowFromModal] = useState(false);
  const [showToModal, setShowToModal] = useState(false);

  const handleSearch = () => {
    navigation?.navigate('BusResults', {
      from: fromCity,
      to: toCity,
      date,
      returnDate: isRoundTrip ? returnDate : null,
    });
  };

  const renderCityPicker = (
    title: string,
    cities: string[],
    onSelectCity: (city: string) => void,
    onClose: () => void,
  ) => (
    <View style={styles.cityPickerContainer}>
      <Text style={styles.pickerTitle}>{title}</Text>
      <FlatList
        data={cities}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.cityItem}
            onPress={() => {
              onSelectCity(item);
              onClose();
            }}
          >
            <Text style={styles.cityItemText}>{item}</Text>
          </TouchableOpacity>
        )}
        keyExtractor={(item) => item}
        scrollEnabled={false}
      />
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.screenTitle}>Search Buses</Text>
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
              style={styles.cityButton}
              onPress={() => setShowFromModal(true)}
            >
              <Text style={styles.cityLabel}>From</Text>
              <Text style={styles.cityName}>{fromCity}</Text>
              <Text style={styles.downArrow}>▼</Text>
            </TouchableOpacity>

            <View style={styles.swapButton}>
              <Text style={styles.swapIcon}>⇅</Text>
            </View>

            <TouchableOpacity
              style={styles.cityButton}
              onPress={() => setShowToModal(true)}
            >
              <Text style={styles.cityLabel}>To</Text>
              <Text style={styles.cityName}>{toCity}</Text>
              <Text style={styles.downArrow}>▼</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.dateSection}>
            <TouchableOpacity style={styles.dateButton}>
              <Text style={styles.dateLabel}>Departure</Text>
              <Text style={styles.dateValue}>{date}</Text>
            </TouchableOpacity>

            {isRoundTrip && (
              <TouchableOpacity style={styles.dateButton}>
                <Text style={styles.dateLabel}>Return</Text>
                <Text style={styles.dateValue}>{returnDate || 'Select'}</Text>
              </TouchableOpacity>
            )}
          </View>

          <Button
            title="Search Buses"
            onPress={handleSearch}
            style={styles.searchButton}
          />
        </Card>

        <View style={styles.recentSearchesSection}>
          <Text style={styles.recentSearchTitle}>Recent Searches</Text>
          <Chip label="Mumbai → Delhi" onPress={() => handleSearch()} />
          <Chip label="Delhi → Bangalore" onPress={() => handleSearch()} />
          <Chip label="Pune → Mumbai" onPress={() => handleSearch()} />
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
            {renderCityPicker(
              'Select From City',
              SAMPLE_CITIES,
              setFromCity,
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
            {renderCityPicker(
              'Select To City',
              SAMPLE_CITIES,
              setToCity,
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
  cityButton: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    marginBottom: spacing.md,
    minHeight: 44,
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
  },
  cityLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  cityName: {
    fontSize: 16,
    color: colors.text,
    fontWeight: 'bold',
    flex: 1,
    marginLeft: spacing.md,
  },
  downArrow: {
    fontSize: 12,
    color: colors.textSecondary,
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
    minHeight: 44,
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
  recentSearchesSection: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
  },
  recentSearchTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.md,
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
  cityPickerContainer: {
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
  cityItem: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    minHeight: 44,
    justifyContent: 'center',
  },
  cityItemText: {
    fontSize: 16,
    color: colors.text,
    fontWeight: '500',
  },
});
