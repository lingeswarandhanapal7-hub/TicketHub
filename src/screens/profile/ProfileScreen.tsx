import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useState } from 'react';
import { ScrollView,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Image,
  FlatList,
  TextInput,
  Modal } from 'react-native';
import { spacing, borderRadius, shadows } from '../../theme/colors';
import { useTheme } from '../../hooks/useTheme';
import { Card, Button, Badge, Icon } from '../../components';
import { mockUser, mockPaymentMethods, mockTravelers, PaymentMethod, Traveler } from '../../data/mockUsers';
import { useDispatch, useSelector } from 'react-redux';
import { logout, updateProfile } from '../../redux/slices/authSlice';
import { setThemeMode, ThemeMode } from '../../redux/slices/themeSlice';
import { RootState } from '../../redux/store';

const PRESET_AVATARS = [
  { id: 'luffy', name: 'Luffy', url: require('../../assets/avatars/luffy.png') },
  { id: 'zoro', name: 'Zoro', url: require('../../assets/avatars/zoro.png') },
  { id: 'nami', name: 'Nami', url: require('../../assets/avatars/nami.png') },
  { id: 'sanji', name: 'Sanji', url: require('../../assets/avatars/sanji.png') },
  { id: 'chopper', name: 'Chopper', url: require('../../assets/avatars/chopper.png') },
  { id: 'robin', name: 'Robin', url: require('../../assets/avatars/robin.png') },
  { id: 'usopp', name: 'Usopp', url: require('../../assets/avatars/usopp.png') },
  { id: 'brook', name: 'Brook', url: require('../../assets/avatars/brook.png') },
];

const getImageSource = (avatar: any) => {
  if (!avatar) return { uri: 'https://via.placeholder.com/100?text=User' };
  if (typeof avatar === 'string') return { uri: avatar };
  return avatar; // require() statement
};

interface ProfileScreenProps {
  navigation?: any;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({ navigation }) => {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const [showSettings, setShowSettings] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [avatarUrl, setAvatarUrl] = useState<string | number>('');
  const [showAvatarModal, setShowAvatarModal] = useState(false);
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);
  const themeMode = useSelector((state: RootState) => state.theme.mode);
  const displayUser = user || mockUser;

  const startEditing = () => {
    setName(displayUser.name);
    setPhone(displayUser.phone);
    setAvatarUrl(displayUser.avatar);
    setIsEditing(true);
  };

  const handleSave = () => {
    if (!name.trim()) return;
    dispatch(updateProfile({ 
      name: name.trim(), 
      phone: phone.trim(),
      avatar: avatarUrl || displayUser.avatar
    }));
    setIsEditing(false);
  };

  const handleLogout = () => {
    dispatch(logout());
  };

  const handleThemeChange = (mode: ThemeMode) => {
    dispatch(setThemeMode(mode));
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 115 }}
      >
        <View style={styles.header}>
          <Text style={styles.screenTitle}>Profile</Text>
        </View>

        <Card style={styles.profileCard}>
          <View style={styles.profileContent}>
            <TouchableOpacity 
              disabled={!isEditing} 
              onPress={() => setShowAvatarModal(true)}
              style={styles.avatarWrapper}
            >
              <Image
                source={getImageSource(isEditing ? avatarUrl : displayUser.avatar)}
                style={[styles.avatar, isEditing && styles.avatarEditing]}
              />
              {isEditing && (
                <View style={styles.cameraOverlay}>
                  <Icon name="camera" size={16} color="#FFFFFF" />
                </View>
              )}
            </TouchableOpacity>
            <View style={styles.profileInfo}>
              {isEditing ? (
                <>
                  <Text style={[styles.userEmail, { marginBottom: spacing.md }]}>{displayUser.email}</Text>
                  <View style={styles.editInputContainer}>
                    <Text style={styles.inputLabel}>Name</Text>
                    <TextInput
                      style={styles.textInput}
                      value={name}
                      onChangeText={setName}
                      placeholder="Enter name"
                      placeholderTextColor={colors.textTertiary}
                    />
                  </View>
                  <View style={styles.editInputContainer}>
                    <Text style={styles.inputLabel}>Phone Number</Text>
                    <TextInput
                      style={styles.textInput}
                      value={phone}
                      onChangeText={setPhone}
                      placeholder="Enter phone number"
                      placeholderTextColor={colors.textTertiary}
                      keyboardType="phone-pad"
                    />
                  </View>
                </>
              ) : (
                <>
                  <Text style={styles.userName}>{displayUser.name}</Text>
                  <Text style={styles.userEmail}>{displayUser.email}</Text>
                  <Text style={styles.userPhone}>{displayUser.phone}</Text>
                </>
              )}
            </View>
          </View>
          {isEditing ? (
            <View style={styles.buttonRow}>
              <Button 
                title="Save" 
                onPress={handleSave} 
                style={[styles.actionButton, styles.saveButton]} 
              />
              <Button 
                title="Cancel" 
                variant="outline" 
                onPress={() => setIsEditing(false)} 
                style={[styles.actionButton, styles.cancelButton]} 
              />
            </View>
          ) : (
            <Button title="Edit Profile" onPress={startEditing} style={styles.editButton} />
          )}
        </Card>

        <Modal
          visible={showAvatarModal}
          transparent={true}
          animationType="slide"
          onRequestClose={() => setShowAvatarModal(false)}
        >
          <View style={styles.modalOverlay}>
            <Card style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Choose Profile Picture</Text>
                <TouchableOpacity onPress={() => setShowAvatarModal(false)}>
                  <Text style={styles.closeButtonText}></Text>
                </TouchableOpacity>
              </View>

              <Text style={styles.modalSubtitle}>Choose a preset avatar:</Text>
              <View style={styles.avatarGrid}>
                {PRESET_AVATARS.map((item) => (
                  <TouchableOpacity
                    key={item.id}
                    style={[
                      styles.gridAvatarWrapper,
                      avatarUrl === item.url && styles.selectedGridAvatar
                    ]}
                    onPress={() => setAvatarUrl(item.url)}
                  >
                    <Image source={getImageSource(item.url)} style={styles.gridAvatar} />
                    <Text style={styles.gridAvatarLabel}>{item.name}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.modalSubtitle}>Or enter a custom image URL:</Text>
              <TextInput
                style={styles.modalInput}
                value={typeof avatarUrl === 'number' ? '' : avatarUrl}
                onChangeText={setAvatarUrl}
                placeholder="https://example.com/avatar.png"
                placeholderTextColor={colors.textTertiary}
                autoCapitalize="none"
                autoCorrect={false}
              />

              <Button
                title="Apply Picture"
                onPress={() => setShowAvatarModal(false)}
                style={styles.applyButton}
              />
            </Card>
          </View>
        </Modal>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Saved Payment Methods</Text>
          </View>
          {mockPaymentMethods.map((method: PaymentMethod) => (
            <Card key={method.id} style={styles.paymentCard}>
              <View style={styles.paymentContent}>
                <View>
                  <Text style={styles.paymentName}>{method.name}</Text>
                  {method.lastFour && (
                    <Text style={styles.paymentDetails}>
                      •••• {method.lastFour}
                    </Text>
                  )}
                  {method.expiryDate && (
                    <Text style={styles.paymentDetails}>
                      Expires: {method.expiryDate}
                    </Text>
                  )}
                </View>
                {method.isDefault && (
                  <Badge label="Default" variant="primary" size="sm" />
                )}
              </View>
            </Card>
          ))}
          <Button
            title="Add Payment Method"
            onPress={() => {}}
            variant="outline"
            style={styles.addButton}
          />
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Saved Travelers</Text>
          </View>
          {mockTravelers.map((traveler: Traveler) => (
            <Card key={traveler.id} style={styles.travelerCard}>
              <View style={styles.travelerContent}>
                <View>
                  <Text style={styles.travelerName}>{traveler.name}</Text>
                  <Text style={styles.travelerDetails}>
                    Age {traveler.age} • {traveler.gender}
                  </Text>
                  <Text style={styles.travelerContact}>{traveler.email}</Text>
                </View>
              </View>
            </Card>
          ))}
          <Button
            title="Add Traveler"
            onPress={() => {}}
            variant="outline"
            style={styles.addButton}
          />
        </View>

        <View style={styles.section}>
          <TouchableOpacity
            style={styles.settingsButton}
            onPress={() => setShowSettings(!showSettings)}
          >
            <Icon name="settings" size={20} color={colors.primary} style={styles.settingsIcon as any} />
            <Text style={styles.settingsLabel}>Settings</Text>
            <Text style={styles.arrow}>{showSettings ? '' : ''}</Text>
          </TouchableOpacity>

          {showSettings && (
            <>
              <View style={styles.themeSettingContainer}>
                <Text style={styles.settingLabel}>Theme Mode</Text>
                <View style={styles.themeToggleRow}>
                  {(['light', 'dark', 'system'] as ThemeMode[]).map((m) => (
                    <TouchableOpacity
                      key={m}
                      style={[
                        styles.themeOptionButton,
                        themeMode === m && styles.themeOptionButtonActive,
                      ]}
                      onPress={() => handleThemeChange(m)}
                    >
                      <Text
                        style={[
                          styles.themeOptionText,
                          themeMode === m && styles.themeOptionTextActive,
                        ]}
                      >
                        {m.charAt(0).toUpperCase() + m.slice(1)}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
              <TouchableOpacity style={styles.settingItem}>
                <Text style={styles.settingLabel}>Notifications</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.settingItem}>
                <Text style={styles.settingLabel}>Privacy & Security</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.settingItem}>
                <Text style={styles.settingLabel}>Language & Region</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.settingItem}>
                <Text style={styles.settingLabel}>About TicketHub</Text>
              </TouchableOpacity>
            </>
          )}
        </View>

        <View style={styles.section}>
          <Button
            title="Logout"
            onPress={handleLogout}
            variant="danger"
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
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    backgroundColor: colors.background,
  },
  screenTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
  },
  profileCard: {
    margin: spacing.lg,
    alignItems: 'center',
  },
  profileContent: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  avatarContainer: {
    marginBottom: spacing.md,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.primary,
  },
  profileInfo: {
    alignItems: 'center',
  },
  userName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  userEmail: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  userPhone: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  editButton: {
    alignSelf: 'stretch',
    marginTop: spacing.md,
  },
  section: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  sectionHeader: {
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
  },
  paymentCard: {
    marginBottom: spacing.md,
  },
  paymentContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  paymentName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  paymentDetails: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  addButton: {
    marginTop: spacing.md,
    borderWidth: 1,
  },
  travelerCard: {
    marginBottom: spacing.md,
  },
  travelerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  travelerName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  travelerDetails: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  travelerContact: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  settingsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    marginBottom: spacing.md,
    minHeight: 44,
  },
  settingsIcon: {
    fontSize: 20,
    marginRight: spacing.md,
  },
  settingsLabel: {
    fontSize: 16,
    color: colors.text,
    fontWeight: '500',
    flex: 1,
  },
  arrow: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  settingItem: {
    backgroundColor: colors.background,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    minHeight: 44,
    justifyContent: 'center',
  },
  settingLabel: {
    fontSize: 15,
    color: colors.text,
  },
  themeSettingContainer: {
    backgroundColor: colors.background,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  themeToggleRow: {
    flexDirection: 'row',
    marginTop: spacing.sm,
    backgroundColor: colors.surfaceVariant,
    borderRadius: borderRadius.sm,
    padding: 2,
  },
  themeOptionButton: {
    flex: 1,
    paddingVertical: spacing.sm,
    alignItems: 'center',
    borderRadius: borderRadius.sm - 2,
  },
  themeOptionButtonActive: {
    backgroundColor: colors.surface,
    ...shadows.sm,
  },
  themeOptionText: {
    fontSize: 13,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  themeOptionTextActive: {
    color: colors.primary,
    fontWeight: 'bold',
  },
  editInputContainer: {
    width: '100%',
    marginTop: spacing.md,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.textSecondary,
    marginBottom: spacing.xs,
    alignSelf: 'flex-start',
  },
  textInput: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    fontSize: 15,
    color: colors.text,
    backgroundColor: colors.background,
    width: 250,
    minHeight: 40,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: spacing.lg,
  },
  actionButton: {
    flex: 1,
    marginHorizontal: spacing.xs,
  },
  saveButton: {},
  cancelButton: {},
  avatarWrapper: {
    position: 'relative',
    marginBottom: spacing.md,
  },
  avatarEditing: {
    opacity: 0.8,
  },
  cameraOverlay: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: colors.primary,
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.surface,
  },
  cameraIconText: {
    fontSize: 14,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.lg,
  },
  modalContent: {
    width: '100%',
    backgroundColor: colors.surface,
    padding: spacing.xl,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
  },
  closeButtonText: {
    fontSize: 20,
    color: colors.textSecondary,
    fontWeight: 'bold',
  },
  modalSubtitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textSecondary,
    marginTop: spacing.md,
    marginBottom: spacing.md,
  },
  avatarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  gridAvatarWrapper: {
    width: '23%',
    alignItems: 'center',
    marginBottom: spacing.md,
    padding: spacing.xs,
    borderWidth: 2,
    borderColor: 'transparent',
    borderRadius: borderRadius.md,
  },
  selectedGridAvatar: {
    borderColor: colors.primary,
    backgroundColor: colors.background,
  },
  gridAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.primary,
    marginBottom: spacing.xs,
  },
  gridAvatarLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.text,
  },
  modalInput: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    fontSize: 14,
    color: colors.text,
    backgroundColor: colors.background,
    width: '100%',
    minHeight: 40,
    marginBottom: spacing.xl,
  },
  applyButton: {
    width: '100%',
  },
});
