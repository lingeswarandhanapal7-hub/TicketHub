import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView,
  StyleSheet,
  View,
  Text,
  FlatList,
  TouchableOpacity } from 'react-native';
import { spacing, borderRadius } from '../theme/colors';
import { useTheme } from '../hooks/useTheme';
import { Card, Badge, Icon } from '../components';
import { IconName } from '../components/Icon';
import { mockNotifications, Notification } from '../data/mockNotifications';

interface NotificationsScreenProps {
  navigation?: any;
}

export const NotificationsScreen: React.FC<NotificationsScreenProps> = ({
  navigation,
}) => {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const [notifications, setNotifications] = useState(mockNotifications);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const handleMarkAsRead = (id: string) => {
    setNotifications(
      notifications.map((notif) =>
        notif.id === id ? { ...notif, read: true } : notif,
      ),
    );
  };

  const handleDeleteNotification = (id: string) => {
    setNotifications(notifications.filter((notif) => notif.id !== id));
  };

  const getTypeIcon = (type: string): IconName => {
    switch (type) {
      case 'booking':
        return 'ticket';
      case 'reminder':
        return 'clock';
      case 'offer':
        return 'star';
      case 'system':
        return 'info';
      default:
        return 'megaphone';
    }
  };

  const getTypeBadgeVariant = (
    type: string,
  ): 'primary' | 'success' | 'error' | 'warning' => {
    switch (type) {
      case 'booking':
        return 'primary';
      case 'reminder':
        return 'warning';
      case 'offer':
        return 'success';
      case 'system':
        return 'error';
      default:
        return 'primary';
    }
  };

  const renderNotification = ({ item }: { item: Notification }) => (
    <TouchableOpacity
      onPress={() => {
        setSelectedId(item.id);
        handleMarkAsRead(item.id);
      }}
      activeOpacity={0.7}
    >
      <Card
        style={[
          styles.notificationCard,
          {
            backgroundColor: item.read ? colors.background : '#F0F4FF',
          },
        ]}
      >
        <View style={styles.notificationContent}>
          <View style={styles.iconContainer}>
            <Icon name={getTypeIcon(item.type)} size={20} color={colors.primary} />
          </View>

          <View style={styles.contentContainer}>
            <View style={styles.titleRow}>
              <Text
                style={[
                  styles.title,
                  { fontWeight: item.read ? '500' : 'bold' },
                ]}
              >
                {item.title}
              </Text>
              {!item.read && <View style={styles.unreadDot} />}
            </View>
            <Text style={styles.message} numberOfLines={2}>
              {item.message}
            </Text>
            <Text style={styles.timestamp}>{item.timestamp}</Text>
          </View>
        </View>

        {selectedId === item.id && (
          <View style={styles.actionContainer}>
            <TouchableOpacity
              onPress={() => handleMarkAsRead(item.id)}
              style={styles.actionButton}
            >
              <Text style={styles.actionText}>Mark as Read</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => handleDeleteNotification(item.id)}
              style={[styles.actionButton, { borderLeftWidth: 1, borderLeftColor: colors.border }]}
            >
              <Text style={[styles.actionText, { color: colors.error }]}>Delete</Text>
            </TouchableOpacity>
          </View>
        )}
      </Card>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.screenTitle}>Notifications</Text>
        <Badge label={`${notifications.filter((n) => !n.read).length} New`} />
      </View>

      <FlatList
        data={notifications}
        renderItem={renderNotification}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Icon name="bell" size={48} color={colors.textSecondary} shadow />
            <Text style={styles.emptyText}>No notifications yet</Text>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    backgroundColor: colors.background,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  screenTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
  },
  listContainer: {
    padding: spacing.lg,
    paddingBottom: 110,
    flexGrow: 1,
  },
  notificationCard: {
    marginBottom: spacing.md,
    padding: spacing.md,
  },
  notificationContent: {
    flexDirection: 'row',
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
    marginTop: spacing.xs,
  },
  typeIcon: {
    fontSize: 20,
  },
  contentContainer: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  title: {
    fontSize: 15,
    color: colors.text,
    flex: 1,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary,
    marginLeft: spacing.sm,
  },
  message: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
    lineHeight: 18,
  },
  timestamp: {
    fontSize: 12,
    color: colors.textTertiary,
  },
  actionContainer: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: colors.border,
    marginTop: spacing.md,
  },
  actionButton: {
    flex: 1,
    paddingVertical: spacing.md,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 44,
  },
  actionText: {
    fontSize: 13,
    color: colors.primary,
    fontWeight: '600',
  },
  emptyContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing.xxxl,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: spacing.md,
  },
  emptyText: {
    fontSize: 16,
    color: colors.textSecondary,
    fontWeight: '500',
  },
});
