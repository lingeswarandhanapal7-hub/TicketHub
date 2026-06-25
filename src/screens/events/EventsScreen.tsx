import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView,
  StyleSheet,
  View,
  Text,
  FlatList,
  TouchableOpacity } from 'react-native';
import { spacing, borderRadius, shadows } from '../../theme/colors';
import { useTheme } from '../../hooks/useTheme';
import { Card, Button, Chip, Icon } from '../../components';
import { mockEvents } from '../../data/mockEvents';

interface EventsListScreenProps {
  navigation?: any;
}

export const EventsListScreen: React.FC<EventsListScreenProps> = ({
  navigation,
}) => {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredEvents = selectedCategory
    ? mockEvents.filter((e) => e.category === selectedCategory)
    : mockEvents;

  const categories = [
    'Concerts',
    'Sports',
    'Comedy',
    'Theatre',
    'Workshops',
  ] as const;

  const renderEvent = ({ item }: { item: typeof mockEvents[0] }) => (
    <TouchableOpacity
      onPress={() =>
        navigation?.navigate('EventDetail', { eventId: item.id })
      }
      activeOpacity={0.7}
      style={styles.eventGridItem}
    >
      <Card style={styles.eventCard}>
        <View style={styles.eventImage}>
          <Icon
            name={
              item.category === 'Concerts'
                ? 'microphone'
                : item.category === 'Sports'
                ? 'sports'
                : item.category === 'Comedy' || item.category === 'Theatre'
                ? 'theater'
                : 'book'
            }
            size={32}
            color={colors.primary}
          />
        </View>
        <View style={styles.eventInfo}>
          <Text style={styles.eventTitle} numberOfLines={2}>
            {item.title}
          </Text>
          <Text style={styles.eventCategory}>{item.category}</Text>
          <Text style={styles.eventDate}>{item.date}</Text>
        </View>
      </Card>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.screenTitle}>Events</Text>
      </View>

      <View style={styles.filterContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterScroll}
        >
          <Chip
            label="All"
            selected={selectedCategory === null}
            onPress={() => setSelectedCategory(null)}
          />
          {categories.map((category) => (
            <Chip
              key={category}
              label={category}
              selected={selectedCategory === category}
              onPress={() => setSelectedCategory(category)}
            />
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={filteredEvents}
        renderItem={renderEvent}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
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
  filterContainer: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.background,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  filterScroll: {
    flex: undefined,
  },
  listContainer: {
    padding: spacing.lg,
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  eventGridItem: {
    flex: 1,
    marginRight: spacing.md,
  },
  eventCard: {
    padding: 0,
    overflow: 'hidden',
  },
  eventImage: {
    width: '100%',
    height: 150,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  eventEmoji: {
    fontSize: 64,
  },
  eventInfo: {
    padding: spacing.md,
  },
  eventTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.xs,
    lineHeight: 18,
  },
  eventCategory: {
    fontSize: 12,
    color: colors.secondary,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  eventDate: {
    fontSize: 12,
    color: colors.textSecondary,
  },
});
