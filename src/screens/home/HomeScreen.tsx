import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Image } from 'react-native';
import { useSelector } from 'react-redux';
import { spacing, borderRadius, shadows } from '../../theme/colors';
import { useTheme } from '../../hooks/useTheme';
import { Card, Icon } from '../../components';
import { RootState } from '../../redux/store';
import { CATEGORIES } from '../../utils/constants';
import { formatDate } from '../../utils/helpers';

export const HomeScreen = ({ navigation }: any) => {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const user = useSelector((state: RootState) => state.auth.user);
  const bookings = useSelector((state: RootState) => state.booking.bookings);
  
  // Find the next upcoming booking
  const upcomingBooking = bookings.find((b) => b.status === 'upcoming');

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile / Header */}
        <View style={styles.header}>
          <View style={styles.headerTextContainer}>
            <Text style={styles.greetingText}>Hello,</Text>
            <Text style={styles.userNameText}>{user?.name || 'Guest User'}</Text>
          </View>
          <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
            <Image
              source={
                typeof user?.avatar === 'number'
                  ? user.avatar
                  : { uri: user?.avatar || 'https://via.placeholder.com/100?text=User' }
              }
              style={styles.avatar}
            />
          </TouchableOpacity>
        </View>

        {/* Promo / Banner Card */}
        <View style={styles.section}>
          <Card style={styles.promoCard}>
            <View style={styles.promoTextContainer}>
              <Text style={styles.promoTitle}>Super Booking Sale</Text>
              <Text style={styles.promoSubtitle}>Get up to 20% off on your first flight or train booking using promo code TICKETNEW</Text>
            </View>
            <Icon 
              name="flight" 
              size={36} 
              color={colors.background} 
              shadow={true} 
              shadowColor="#000000" 
              style={styles.promoEmoji as any}
            />
          </Card>
        </View>

        {/* Categories Grid */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Book Tickets</Text>
          <View style={styles.categoryGrid}>
            {CATEGORIES.map((category) => (
              <TouchableOpacity
                key={category.id}
                style={styles.categoryCardWrapper}
                onPress={() => navigation.navigate(category.route)}
                activeOpacity={0.7}
              >
                <Card style={styles.categoryCard}>
                  <Icon
                    name={category.icon as any}
                    size={28}
                    color={colors.primary}
                    shadow={true}
                    shadowColor={colors.primary}
                    style={styles.categoryIcon as any}
                  />
                  <Text style={styles.categoryLabel}>{category.label}</Text>
                </Card>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Next Upcoming Booking */}
        {upcomingBooking && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Your Next Trip / Event</Text>
            <TouchableOpacity
              onPress={() => navigation.navigate('BookingDetail', { ticketId: upcomingBooking.id })}
              activeOpacity={0.9}
            >
              <Card style={styles.ticketCard}>
                <View style={styles.ticketHeader}>
                  <View style={styles.ticketTypeBadge}>
                    <Text style={styles.ticketTypeText}>
                      {upcomingBooking.type.toUpperCase()}
                    </Text>
                  </View>
                  <Text style={styles.bookingIdText}>{upcomingBooking.bookingId}</Text>
                </View>
                
                <Text style={styles.ticketTitle}>{upcomingBooking.title}</Text>
                
                <View style={styles.ticketDivider} />
                
                <View style={styles.ticketFooter}>
                  <View>
                    <Text style={styles.ticketLabel}>DATE & TIME</Text>
                    <Text style={styles.ticketValue}>
                      {formatDate(upcomingBooking.date)} at {upcomingBooking.time}
                    </Text>
                  </View>
                  <View style={styles.alignRight}>
                    <Text style={styles.ticketLabel}>LOCATION</Text>
                    <Text style={styles.ticketValue} numberOfLines={1}>
                      {upcomingBooking.location}
                    </Text>
                  </View>
                </View>
              </Card>
            </TouchableOpacity>
          </View>
        )}

        {/* Quick Actions */}
        <View style={[styles.section, styles.bottomPadding]}>
          <Text style={styles.sectionTitle}>Popular Recommendations</Text>
          <TouchableOpacity
            style={styles.actionRow}
            onPress={() => navigation.navigate('MovieList')}
          >
            <View style={styles.actionIconContainer}>
              <Icon name="movie" size={22} color={colors.primary} />
            </View>
            <View style={styles.actionDetails}>
              <Text style={styles.actionTitle}>Trending Movies</Text>
              <Text style={styles.actionSubtitle}>Check out what's playing in theatres near you</Text>
            </View>
            <Text style={styles.actionArrow}>➔</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionRow}
            onPress={() => navigation.navigate('EventsList')}
          >
            <View style={[styles.actionIconContainer, { backgroundColor: colors.surfaceVariant }]}>
              <Icon name="event" size={22} color={colors.primary} />
            </View>
            <View style={styles.actionDetails}>
              <Text style={styles.actionTitle}>Upcoming Events</Text>
              <Text style={styles.actionSubtitle}>Live concerts, sports, comedy shows and more</Text>
            </View>
            <Text style={styles.actionArrow}>➔</Text>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    backgroundColor: colors.background,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerTextContainer: {
    flexDirection: 'column',
  },
  greetingText: {
    fontSize: 14,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  userNameText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.surfaceVariant,
  },
  section: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.md,
  },
  promoCard: {
    backgroundColor: colors.primary,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.lg,
  },
  promoTextContainer: {
    flex: 1,
    paddingRight: spacing.md,
  },
  promoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.background,
    marginBottom: spacing.xs,
  },
  promoSubtitle: {
    fontSize: 12,
    color: colors.background,
    opacity: 0.9,
    lineHeight: 16,
  },
  promoEmoji: {
    fontSize: 36,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  categoryCardWrapper: {
    width: '48%',
    marginBottom: spacing.md,
  },
  categoryCard: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
    marginBottom: 0,
  },
  categoryIcon: {
    fontSize: 32,
    marginBottom: spacing.sm,
  },
  categoryLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.text,
  },
  ticketCard: {
    borderLeftWidth: 4,
    borderLeftColor: colors.secondary,
    padding: spacing.md,
  },
  ticketHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  ticketTypeBadge: {
    backgroundColor: colors.secondary + '15',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  ticketTypeText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  bookingIdText: {
    fontSize: 12,
    color: colors.textTertiary,
    fontWeight: '600',
  },
  ticketTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.md,
  },
  ticketDivider: {
    height: 1,
    backgroundColor: colors.border,
    marginBottom: spacing.md,
    borderStyle: 'dashed',
  },
  ticketFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  ticketLabel: {
    fontSize: 10,
    color: colors.textSecondary,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  ticketValue: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.text,
  },
  alignRight: {
    alignItems: 'flex-end',
    flex: 1,
    marginLeft: spacing.md,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    marginBottom: spacing.md,
    ...shadows.sm,
  },
  actionIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#EEF2FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  actionIcon: {
    fontSize: 22,
  },
  actionDetails: {
    flex: 1,
  },
  actionTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: colors.text,
  },
  actionSubtitle: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  actionArrow: {
    fontSize: 16,
    color: colors.textSecondary,
    fontWeight: 'bold',
    paddingHorizontal: spacing.sm,
  },
  bottomPadding: {
    paddingBottom: spacing.xxxl,
  },
});
