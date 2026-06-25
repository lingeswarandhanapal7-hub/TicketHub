import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  TextInput,
  FlatList } from 'react-native';
import { spacing, borderRadius } from '../theme/colors';
import { useTheme } from '../hooks/useTheme';
import { Card, Chip, Icon } from '../components';

interface SearchScreenProps {
  navigation?: any;
}

const CATEGORIES = ['Movies', 'Bus', 'Flight', 'Train', 'Events'];
const RECENT_SEARCHES = [
  'Mumbai to Delhi',
  'Dune: Part Two',
  'Flights to New York',
  'Cricket Match',
];

export const SearchScreen: React.FC<SearchScreenProps> = ({ navigation }) => {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const handleSearchSubmit = () => {
    if (searchText.trim()) {
      // Navigate to results with search query
      navigation?.navigate('Results', { query: searchText });
    }
  };

  const handleRecentSearch = (item: string) => {
    setSearchText(item);
    navigation?.navigate('Results', { query: item });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.screenTitle}>Explore & Search</Text>
        </View>

        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search for bookings, places, events..."
            placeholderTextColor={colors.textTertiary}
            value={searchText}
            onChangeText={setSearchText}
            onSubmitEditing={handleSearchSubmit}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <View style={styles.categoryContainer}>
            {CATEGORIES.map((category) => (
              <TouchableOpacity
                key={category}
                onPress={() => {
                  setSelectedCategory(category);
                  navigation?.navigate(
                    `${category}List`,
                    { category },
                  );
                }}
                activeOpacity={0.7}
              >
                <Card style={styles.categoryCard}>
                  <Text style={styles.categoryText}>{category}</Text>
                </Card>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Category Chips</Text>
          </View>
          <View style={styles.chipContainer}>
            {['Upcoming', 'Nearby', 'Popular', 'On Sale', 'New'].map((chip) => (
              <Chip
                key={chip}
                label={chip}
                selected={selectedCategory === chip}
                onPress={() => setSelectedCategory(chip)}
              />
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Searches</Text>
            <TouchableOpacity>
              <Text style={styles.clearText}>Clear</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.recentContainer}>
            {RECENT_SEARCHES.map((item, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => handleRecentSearch(item)}
                style={styles.recentItem}
              >
                <View style={styles.recentIcon}>
                  <Icon name="search" size={16} color={colors.textSecondary} />
                </View>
                <Text style={styles.recentText}>{item}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => navigation?.navigate('MoviesList')}
          >
            <Icon name="movie" size={24} color={colors.primary} style={styles.actionEmoji as any} />
            <Text style={styles.actionLabel}>Browse Movies</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => navigation?.navigate('BusSearch')}
          >
            <Icon name="bus" size={24} color={colors.primary} style={styles.actionEmoji as any} />
            <Text style={styles.actionLabel}>Search Buses</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => navigation?.navigate('FlightSearch')}
          >
            <Icon name="flight" size={24} color={colors.primary} style={styles.actionEmoji as any} />
            <Text style={styles.actionLabel}>Search Flights</Text>
          </TouchableOpacity>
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
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    backgroundColor: colors.background,
  },
  screenTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
  },
  searchContainer: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.background,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  searchInput: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    fontSize: 16,
    color: colors.text,
    minHeight: 44,
  },
  section: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
  },
  clearText: {
    fontSize: 14,
    color: colors.primary,
    fontWeight: '600',
  },
  categoryContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  categoryCard: {
    width: '48%',
    marginBottom: spacing.md,
    padding: spacing.md,
    backgroundColor: colors.primary,
  },
  categoryText: {
    color: colors.background,
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  recentContainer: {
    backgroundColor: colors.background,
    borderRadius: borderRadius.md,
    overflow: 'hidden',
  },
  recentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  recentIcon: {
    marginRight: spacing.md,
  },
  iconText: {
    fontSize: 18,
  },
  recentText: {
    fontSize: 15,
    color: colors.text,
    flex: 1,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    marginBottom: spacing.md,
    minHeight: 44,
  },
  actionEmoji: {
    fontSize: 24,
    marginRight: spacing.md,
  },
  actionLabel: {
    fontSize: 16,
    color: colors.text,
    fontWeight: '500',
    flex: 1,
  },
});
