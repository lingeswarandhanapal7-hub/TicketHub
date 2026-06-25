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
import { Badge, Card, Chip } from '../../components';
import { mockTickets, Ticket } from '../../data/mockTickets';

interface MyTicketsScreenProps {
  navigation?: any;
}

export const MyTicketsScreen: React.FC<MyTicketsScreenProps> = ({ navigation }) => {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'completed'>('all');

  const filteredTickets = mockTickets.filter((ticket: Ticket) => {
    if (filter === 'all') return true;
    return ticket.status === filter;
  });

  const renderTicket = ({ item }: { item: Ticket }) => (
    <TouchableOpacity
      onPress={() =>
        navigation?.navigate('BookingDetail', { ticketId: item.id })
      }
      activeOpacity={0.7}
    >
      <Card>
        <View style={styles.ticketHeader}>
          <View>
            <Text style={styles.ticketTitle}>{item.title}</Text>
            <Text style={styles.ticketSubtitle}>{item.bookingId}</Text>
          </View>
          <Badge
            label={item.status === 'upcoming' ? 'Upcoming' : item.status === 'completed' ? 'Completed' : 'Cancelled'}
            variant={
              item.status === 'upcoming'
                ? 'primary'
                : item.status === 'completed'
                ? 'success'
                : 'error'
            }
          />
        </View>

        <View style={styles.ticketDetails}>
          <View style={styles.detailRow}>
            <Text style={styles.label}>Date & Time</Text>
            <Text style={styles.value}>
              {item.date} at {item.time}
            </Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.label}>Location</Text>
            <Text style={styles.value}>{item.location}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.label}>Price</Text>
            <Text style={styles.priceValue}>₹{item.price}</Text>
          </View>
        </View>

        <View style={styles.typeIndicator}>
          <View
            style={[
              styles.typeTag,
              {
                backgroundColor:
                  item.type === 'movie'
                    ? '#FF6B6B'
                    : item.type === 'bus'
                    ? '#4ECDC4'
                    : item.type === 'flight'
                    ? '#45B7D1'
                    : item.type === 'train'
                    ? '#FFA07A'
                    : '#95E1D3',
              },
            ]}
          >
            <Text style={styles.typeLabel}>
              {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
            </Text>
          </View>
        </View>
      </Card>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.screenTitle}>My Tickets</Text>
      </View>

      <View style={styles.filterContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <Chip
            label="All"
            selected={filter === 'all'}
            onPress={() => setFilter('all')}
          />
          <Chip
            label="Upcoming"
            selected={filter === 'upcoming'}
            onPress={() => setFilter('upcoming')}
          />
          <Chip
            label="Completed"
            selected={filter === 'completed'}
            onPress={() => setFilter('completed')}
          />
        </ScrollView>
      </View>

      <FlatList
        data={filteredTickets}
        renderItem={renderTicket}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No tickets found</Text>
          </View>
        }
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
  listContainer: {
    padding: spacing.lg,
    paddingBottom: 110,
    flexGrow: 1,
  },
  ticketHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  ticketTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  ticketSubtitle: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  ticketDetails: {
    marginVertical: spacing.md,
    paddingVertical: spacing.md,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.border,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  label: {
    fontSize: 13,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  value: {
    fontSize: 13,
    color: colors.text,
    fontWeight: '500',
  },
  priceValue: {
    fontSize: 16,
    color: colors.primary,
    fontWeight: 'bold',
  },
  typeIndicator: {
    marginTop: spacing.md,
  },
  typeTag: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.sm,
    alignSelf: 'flex-start',
  },
  typeLabel: {
    color: colors.background,
    fontSize: 12,
    fontWeight: '600',
  },
  emptyContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing.xxxl,
  },
  emptyText: {
    fontSize: 16,
    color: colors.textSecondary,
    fontWeight: '500',
  },
});
