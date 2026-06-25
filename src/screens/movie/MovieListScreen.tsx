import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView,
  StyleSheet,
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  Modal } from 'react-native';
import { spacing, borderRadius, shadows } from '../../theme/colors';
import { useTheme } from '../../hooks/useTheme';
import { Card, Button, Chip, Icon } from '../../components';
import { mockMovies } from '../../data/mockMovies';

interface MoviesListScreenProps {
  navigation?: any;
}

const CITIES = ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad'];

export const MoviesListScreen: React.FC<MoviesListScreenProps> = ({
  navigation,
}) => {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const [selectedCity, setSelectedCity] = useState('Mumbai');
  const [showCityModal, setShowCityModal] = useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);

  const renderMovie = ({ item }: { item: typeof mockMovies[0] }) => (
    <TouchableOpacity
      onPress={() => navigation?.navigate('MovieDetail', { movieId: item.id })}
      activeOpacity={0.7}
      style={styles.movieGridItem}
    >
      <Card style={styles.movieCard}>
        <Image
          source={{ uri: item.posterUrl }}
          style={styles.poster}
        />
        <View style={styles.movieInfo}>
          <Text style={styles.movieTitle} numberOfLines={2}>
            {item.title}
          </Text>
          <View style={styles.ratingContainer}>
            <Icon name="star" size={14} color="#B8732B" style={styles.ratingIcon as any} />
            <Text style={styles.ratingText}>{item.rating}</Text>
          </View>
        </View>
      </Card>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.screenTitle}>Movies</Text>
      </View>

      <View style={styles.toolbar}>
        <TouchableOpacity
          style={styles.citySelector}
          onPress={() => setShowCityModal(true)}
        >
          <Text style={styles.citySelectorLabel}>{selectedCity}</Text>
          <Text style={styles.citySelectorArrow}></Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.filterButton}
          onPress={() => setShowFilterModal(true)}
        >
          <Icon name="settings" size={20} color={colors.primary} style={styles.filterIcon as any} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={mockMovies}
        renderItem={renderMovie}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />

      <Modal
        visible={showCityModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowCityModal(false)}
      >
        <View style={styles.modalOverlay}>
          <Card style={styles.cityModal}>
            <Text style={styles.modalTitle}>Select City</Text>
            {CITIES.map((city) => (
              <TouchableOpacity
                key={city}
                style={styles.cityOption}
                onPress={() => {
                  setSelectedCity(city);
                  setShowCityModal(false);
                }}
              >
                <Text
                  style={[
                    styles.cityOptionText,
                    selectedCity === city && styles.cityOptionTextSelected,
                  ]}
                >
                  {city}
                </Text>
                {selectedCity === city && (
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
            <Text style={styles.modalTitle}>Filter & Sort</Text>
            <Text style={styles.filterSubtitle}>Rating</Text>
            <View style={styles.filterChips}>
              <Chip label="All" selected={true} onPress={() => {}} />
              <Chip label="4.5+" onPress={() => {}} />
              <Chip label="4.0+" onPress={() => {}} />
            </View>
            <Text style={styles.filterSubtitle}>Language</Text>
            <View style={styles.filterChips}>
              <Chip label="English" selected={true} onPress={() => {}} />
              <Chip label="Hindi" onPress={() => {}} />
              <Chip label="Regional" onPress={() => {}} />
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
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    backgroundColor: colors.background,
  },
  screenTitle: {
    fontSize: 28,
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
  citySelector: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    marginRight: spacing.md,
    minHeight: 44,
  },
  citySelectorLabel: {
    fontSize: 15,
    color: colors.text,
    fontWeight: '600',
    flex: 1,
  },
  citySelectorArrow: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  filterButton: {
    width: 44,
    height: 44,
    borderRadius: borderRadius.md,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterIcon: {
    fontSize: 20,
  },
  listContainer: {
    padding: spacing.lg,
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  movieGridItem: {
    flex: 1,
    marginRight: spacing.md,
  },
  movieCard: {
    padding: 0,
    overflow: 'hidden',
  },
  poster: {
    width: '100%',
    height: 180,
    backgroundColor: colors.surface,
  },
  movieInfo: {
    padding: spacing.md,
  },
  movieTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.sm,
    lineHeight: 18,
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
    fontSize: 14,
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
  cityModal: {
    width: '100%',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.lg,
  },
  filterModal: {
    width: '100%',
  },
  cityOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    minHeight: 44,
  },
  cityOptionText: {
    fontSize: 16,
    color: colors.text,
    fontWeight: '500',
  },
  cityOptionTextSelected: {
    color: colors.primary,
    fontWeight: 'bold',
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
