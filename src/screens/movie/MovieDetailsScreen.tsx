import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Image,
  FlatList } from 'react-native';
import { spacing, borderRadius, shadows } from '../../theme/colors';
import { useTheme } from '../../hooks/useTheme';
import { Card, Button, Badge, Icon } from '../../components';
import { mockMovies, mockShowTimes } from '../../data/mockMovies';

interface MovieDetailScreenProps {
  navigation?: any;
  route?: any;
}

export const MovieDetailScreen: React.FC<MovieDetailScreenProps> = ({
  navigation,
  route,
}) => {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const movieId = route?.params?.movieId || '1';
  const movie = mockMovies.find((m) => m.id === movieId) || mockMovies[0];

  const renderShowTime = ({ item }: { item: typeof mockShowTimes[0] }) => (
    <TouchableOpacity
      onPress={() =>
        navigation?.navigate('MovieSeats', { showTimeId: item.id })
      }
      activeOpacity={0.7}
    >
      <Card style={styles.showTimeCard}>
        <View style={styles.showTimeHeader}>
          <View>
            <Text style={styles.showTimeTime}>{item.time}</Text>
            <Text style={styles.showTimeTheater}>{item.theater}</Text>
          </View>
          <View style={styles.priceContainer}>
            <Text style={styles.priceText}>₹{item.price}</Text>
            <Badge
              label={`${item.availableSeats} seats`}
              variant={item.availableSeats > 30 ? 'success' : item.availableSeats > 10 ? 'warning' : 'error'}
              size="sm"
            />
          </View>
        </View>
        <View style={styles.showTimeDetails}>
          <Text style={styles.formatText}>{item.format}</Text>
          <Text style={styles.separator}>•</Text>
          <Text style={styles.languageText}>{item.language}</Text>
        </View>
      </Card>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.posterSection}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation?.goBack()}
          >
            <Text style={styles.backButtonText}><Icon name="arrow-back" size={22} color={colors.primary} /></Text>
          </TouchableOpacity>
          <Image
            source={{ uri: movie.posterUrl }}
            style={styles.largePoster}
          />
        </View>

        <View style={styles.contentSection}>
          <View style={styles.titleSection}>
            <Text style={styles.movieTitle}>{movie.title}</Text>
            <View style={styles.ratingBadge}>
              <Icon name="star" size={14} color="#B8732B" style={styles.ratingIcon as any} />
              <Text style={styles.ratingText}>{movie.rating}</Text>
            </View>
          </View>

          <View style={styles.metadataRow}>
            <Badge label={movie.genre.join(', ')} variant="primary" size="sm" />
            <Badge label={`${movie.duration} min`} variant="secondary" size="sm" />
          </View>

          <Card style={styles.infoCard}>
            <Text style={styles.infoLabel}>Synopsis</Text>
            <Text style={styles.synopsisText}>{movie.synopsis}</Text>
          </Card>

          <Card style={styles.infoCard}>
            <Text style={styles.infoLabel}>Cast</Text>
            <View style={styles.castContainer}>
              {movie.cast.map((actor, index) => (
                <View key={index} style={styles.castMember}>
                  <Text style={styles.castText}>{actor}</Text>
                </View>
              ))}
            </View>
          </Card>

          <Card style={styles.infoCard}>
            <Text style={styles.infoLabel}>Languages Available</Text>
            <View style={styles.languagesContainer}>
              {movie.language.map((lang, index) => (
                <Badge
                  key={index}
                  label={lang}
                  variant="success"
                  size="sm"
                />
              ))}
            </View>
          </Card>

          <View style={styles.showTimesSection}>
            <Text style={styles.showTimesTitle}>Select Show Time</Text>
            <FlatList
              data={mockShowTimes}
              renderItem={renderShowTime}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
              showsVerticalScrollIndicator={false}
            />
          </View>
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
  posterSection: {
    position: 'relative',
    height: 300,
    backgroundColor: colors.primary,
  },
  backButton: {
    position: 'absolute',
    top: spacing.lg,
    left: spacing.lg,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.background,
    zIndex: 10,
    justifyContent: 'center',
    alignItems: 'center',
    ...shadows.md,
  },
  backButtonText: {
    fontSize: 24,
    color: colors.primary,
    fontWeight: 'bold',
  },
  largePoster: {
    width: '100%',
    height: '100%',
  },
  contentSection: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
  },
  titleSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.lg,
  },
  movieTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    flex: 1,
    marginRight: spacing.md,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    minHeight: 36,
  },
  ratingIcon: {
    fontSize: 16,
    marginRight: spacing.xs,
  },
  ratingText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.primary,
  },
  metadataRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  infoCard: {
    marginBottom: spacing.md,
  },
  infoLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.md,
  },
  synopsisText: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  castContainer: {
    gap: spacing.sm,
  },
  castMember: {
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  castText: {
    fontSize: 14,
    color: colors.text,
    fontWeight: '500',
  },
  languagesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  showTimesSection: {
    marginTop: spacing.lg,
  },
  showTimesTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.md,
  },
  showTimeCard: {
    marginBottom: spacing.md,
  },
  showTimeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  showTimeTime: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  showTimeTheater: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  priceContainer: {
    alignItems: 'flex-end',
  },
  priceText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: spacing.xs,
  },
  showTimeDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.md,
  },
  formatText: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  separator: {
    marginHorizontal: spacing.sm,
    color: colors.textTertiary,
  },
  languageText: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '500',
  },
});
