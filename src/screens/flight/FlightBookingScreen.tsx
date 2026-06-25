import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  TextInput } from 'react-native';
import { spacing, borderRadius } from '../../theme/colors';
import { useTheme } from '../../hooks/useTheme';
import { Card, Button } from '../../components';

interface Passenger {
  id: string;
  name: string;
  age: string;
  gender: 'M' | 'F' | 'Other';
}

interface PassengerDetailsScreenProps {
  navigation?: any;
  route?: any;
}

export const PassengerDetailsScreen: React.FC<PassengerDetailsScreenProps> = ({
  navigation,
  route,
}) => {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const [passengers, setPassengers] = useState<Passenger[]>([
    { id: '1', name: '', age: '', gender: 'M' },
  ]);

  const handlePassengerChange = (
    id: string,
    field: keyof Passenger,
    value: string,
  ) => {
    setPassengers(
      passengers.map((p) =>
        p.id === id ? { ...p, [field]: value } : p,
      ),
    );
  };

  const isValid = passengers.every(
    (p) => p.name.trim() && p.age.trim() && p.gender,
  );

  const renderPassengerForm = ({ item, index }: { item: Passenger; index: number }) => (
    <Card key={item.id} style={styles.passengerCard}>
      <Text style={styles.passengerTitle}>Passenger {index + 1}</Text>

      <Text style={styles.fieldLabel}>Full Name</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter full name"
        value={item.name}
        onChangeText={(value) =>
          handlePassengerChange(item.id, 'name', value)
        }
        placeholderTextColor={colors.textTertiary}
      />

      <View style={styles.rowContainer}>
        <View style={styles.halfWidth}>
          <Text style={styles.fieldLabel}>Age</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter age"
            value={item.age}
            onChangeText={(value) =>
              handlePassengerChange(item.id, 'age', value)
            }
            placeholderTextColor={colors.textTertiary}
            keyboardType="number-pad"
          />
        </View>

        <View style={styles.halfWidth}>
          <Text style={styles.fieldLabel}>Gender</Text>
          <View style={styles.genderContainer}>
            {(['M', 'F', 'Other'] as const).map((gender) => (
              <TouchableOpacity
                key={gender}
                style={[
                  styles.genderButton,
                  {
                    backgroundColor:
                      item.gender === gender
                        ? colors.primary
                        : colors.surface,
                  },
                ]}
                onPress={() =>
                  handlePassengerChange(item.id, 'gender', gender)
                }
              >
                <Text
                  style={[
                    styles.genderButtonText,
                    {
                      color:
                        item.gender === gender
                          ? colors.background
                          : colors.text,
                    },
                  ]}
                >
                  {gender === 'M' ? '♂' : gender === 'F' ? '♀' : 'Other'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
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
          <Text style={styles.screenTitle}>Passenger Details</Text>
          <View style={{ width: 50 }} />
        </View>

        <Card style={styles.infoCard}>
          <Text style={styles.infoText}>
            Please enter details for all {passengers.length} passenger(s)
          </Text>
        </Card>

        <View style={styles.passengersContainer}>
          {passengers.map((passenger, index) => (
            <View key={passenger.id}>
              {renderPassengerForm({ item: passenger, index })}
            </View>
          ))}
        </View>

        <View style={styles.buttonContainer}>
          <Button
            title="Continue to Payment"
            onPress={() =>
              navigation?.navigate('Review', { passengers })
            }
            disabled={!isValid}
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
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
  },
  infoCard: {
    marginHorizontal: spacing.lg,
    marginVertical: spacing.lg,
    backgroundColor: colors.primary + '10',
  },
  infoText: {
    fontSize: 14,
    color: colors.primary,
    fontWeight: '500',
  },
  passengersContainer: {
    paddingHorizontal: spacing.lg,
  },
  passengerCard: {
    marginBottom: spacing.lg,
  },
  passengerTitle: {
    fontSize: 18,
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
  genderContainer: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  genderButton: {
    flex: 1,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 44,
    borderWidth: 1,
    borderColor: colors.border,
  },
  genderButtonText: {
    fontSize: 18,
    fontWeight: '600',
  },
  buttonContainer: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xxxl,
  },
});
