import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Switch,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';

import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

export default function ProfileScreen() {
  const { colors, isDark, toggleTheme } = useTheme();
  const { user, isAuthenticated, login, sendOTP, logout, updateProfile } = useAuth();
  
  // Authentication states
  const [showLogin, setShowLogin] = useState(false);
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  // Profile editing states
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(user?.name || '');
  const [editEmail, setEditEmail] = useState(user?.email || '');

  const handleSendOTP = async () => {
    if (!email.trim()) {
      Alert.alert('Error', 'Please enter your email address');
      return;
    }

    setIsLoading(true);
    const success = await sendOTP(email);
    setIsLoading(false);

    if (success) {
      setOtpSent(true);
      Alert.alert('OTP Sent', 'Please check your email for the verification code. Use 123456 for demo.');
    } else {
      Alert.alert('Error', 'Failed to send OTP. Please try again.');
    }
  };

  const handleLogin = async () => {
    if (!otp.trim()) {
      Alert.alert('Error', 'Please enter the OTP');
      return;
    }

    setIsLoading(true);
    const success = await login(email, otp);
    setIsLoading(false);

    if (success) {
      setShowLogin(false);
      setOtpSent(false);
      setOtp('');
      setEmail('');
      Alert.alert('Welcome!', 'You have successfully joined the crew! 🏴‍☠️');
    } else {
      Alert.alert('Error', 'Invalid OTP. Please try again.');
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'Leave the Crew?',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', style: 'destructive', onPress: logout },
      ]
    );
  };

  const handleSaveProfile = async () => {
    if (!editName.trim()) {
      Alert.alert('Error', 'Name cannot be empty');
      return;
    }

    await updateProfile({ name: editName, email: editEmail });
    setIsEditing(false);
    Alert.alert('Success', 'Profile updated successfully!');
  };

  const crewMembers = [
    { id: 'luffy', name: 'Luffy', emoji: '🏴‍☠️' },
    { id: 'nami', name: 'Nami', emoji: '🧭' },
    { id: 'sanji', name: 'Sanji', emoji: '👨‍🍳' },
    { id: 'robin', name: 'Robin', emoji: '📚' },
    { id: 'zoro', name: 'Zoro', emoji: '⚔️' },
    { id: 'franky', name: 'Franky', emoji: '🚇' },
    { id: 'chopper', name: 'Chopper', emoji: '🏥' },
  ];

  const travelStyles = [
    { id: 'adventure', name: 'Adventure', emoji: '🏴‍☠️', description: 'Seek excitement and new experiences' },
    { id: 'efficient', name: 'Efficient', emoji: '⚡', description: 'Quick and practical routes' },
    { id: 'scenic', name: 'Scenic', emoji: '🌅', description: 'Beautiful and picturesque paths' },
    { id: 'social', name: 'Social', emoji: '👥', description: 'Discover popular and lively places' },
  ];

  if (!isAuthenticated) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Animatable.View animation="fadeInUp" style={styles.authContainer}>
            <View style={styles.authHeader}>
              <Text style={styles.pirateFlag}>🏴‍☠️</Text>
              <Text style={[styles.authTitle, { color: colors.text }]}>
                Join the Straw Hat Crew!
              </Text>
              <Text style={[styles.authSubtitle, { color: colors.textSecondary }]}>
                Get personalized AI guidance and save your favorite Mumbai treasures
              </Text>
            </View>

            {!showLogin ? (
              <View style={styles.authContent}>
                <TouchableOpacity
                  style={[styles.loginButton, { backgroundColor: colors.pirateRed }]}
                  onPress={() => setShowLogin(true)}
                >
                  <Ionicons name="person-add" size={20} color="white" />
                  <Text style={styles.loginButtonText}>Join the Adventure</Text>
                </TouchableOpacity>

                <View style={styles.features}>
                  <View style={styles.featureItem}>
                    <Ionicons name="location" size={20} color={colors.oceanBlue} />
                    <Text style={[styles.featureText, { color: colors.text }]}>
                      Personalized location recommendations
                    </Text>
                  </View>
                  <View style={styles.featureItem}>
                    <Ionicons name="heart" size={20} color={colors.pirateRed} />
                    <Text style={[styles.featureText, { color: colors.text }]}>
                      Save your treasure map
                    </Text>
                  </View>
                  <View style={styles.featureItem}>
                    <Ionicons name="chatbubbles" size={20} color={colors.treasureGold} />
                    <Text style={[styles.featureText, { color: colors.text }]}>
                      Chat with AI crew members
                    </Text>
                  </View>
                </View>
              </View>
            ) : (
              <View style={styles.authForm}>
                {!otpSent ? (
                  <>
                    <Text style={[styles.formLabel, { color: colors.text }]}>Email Address</Text>
                    <TextInput
                      style={[styles.formInput, { backgroundColor: colors.surface, color: colors.text }]}
                      value={email}
                      onChangeText={setEmail}
                      placeholder="Enter your email"
                      placeholderTextColor={colors.textSecondary}
                      keyboardType="email-address"
                      autoCapitalize="none"
                    />
                    <TouchableOpacity
                      style={[styles.formButton, { backgroundColor: colors.pirateRed }]}
                      onPress={handleSendOTP}
                      disabled={isLoading}
                    >
                      <Text style={styles.formButtonText}>
                        {isLoading ? 'Sending...' : 'Send OTP'}
                      </Text>
                    </TouchableOpacity>
                  </>
                ) : (
                  <>
                    <Text style={[styles.formLabel, { color: colors.text }]}>
                      Enter OTP sent to {email}
                    </Text>
                    <TextInput
                      style={[styles.formInput, { backgroundColor: colors.surface, color: colors.text }]}
                      value={otp}
                      onChangeText={setOtp}
                      placeholder="Enter 6-digit OTP"
                      placeholderTextColor={colors.textSecondary}
                      keyboardType="number-pad"
                      maxLength={6}
                    />
                    <TouchableOpacity
                      style={[styles.formButton, { backgroundColor: colors.pirateRed }]}
                      onPress={handleLogin}
                      disabled={isLoading}
                    >
                      <Text style={styles.formButtonText}>
                        {isLoading ? 'Verifying...' : 'Join Crew'}
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => setOtpSent(false)}>
                      <Text style={[styles.linkText, { color: colors.oceanBlue }]}>
                        Wrong email? Go back
                      </Text>
                    </TouchableOpacity>
                  </>
                )}

                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={() => {
                    setShowLogin(false);
                    setOtpSent(false);
                    setEmail('');
                    setOtp('');
                  }}
                >
                  <Text style={[styles.linkText, { color: colors.textSecondary }]}>
                    Maybe later
                  </Text>
                </TouchableOpacity>
              </View>
            )}
          </Animatable.View>

          {/* Theme Toggle for non-authenticated users */}
          <View style={[styles.settingsSection, { backgroundColor: colors.surface }]}>
            <View style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Ionicons name={isDark ? 'moon' : 'sunny'} size={20} color={colors.text} />
                <Text style={[styles.settingLabel, { color: colors.text }]}>
                  {isDark ? 'Dark' : 'Light'} Mode
                </Text>
              </View>
              <Switch value={isDark} onValueChange={toggleTheme} />
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Profile Header */}
        <Animatable.View animation="fadeInUp" style={[styles.profileHeader, { backgroundColor: colors.surface }]}>
          <View style={[styles.avatarContainer, { backgroundColor: colors.pirateRed }]}>
            <Text style={styles.avatarText}>{user?.name.charAt(0).toUpperCase()}</Text>
          </View>
          
          <View style={styles.profileInfo}>
            {isEditing ? (
              <View style={styles.editingContainer}>
                <TextInput
                  style={[styles.editInput, { backgroundColor: colors.background, color: colors.text }]}
                  value={editName}
                  onChangeText={setEditName}
                  placeholder="Name"
                />
                <TextInput
                  style={[styles.editInput, { backgroundColor: colors.background, color: colors.text }]}
                  value={editEmail}
                  onChangeText={setEditEmail}
                  placeholder="Email"
                  keyboardType="email-address"
                />
                <View style={styles.editActions}>
                  <TouchableOpacity
                    style={[styles.editButton, { backgroundColor: colors.success }]}
                    onPress={handleSaveProfile}
                  >
                    <Text style={styles.editButtonText}>Save</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.editButton, { backgroundColor: colors.textSecondary }]}
                    onPress={() => {
                      setIsEditing(false);
                      setEditName(user?.name || '');
                      setEditEmail(user?.email || '');
                    }}
                  >
                    <Text style={styles.editButtonText}>Cancel</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ) : (
              <>
                <Text style={[styles.profileName, { color: colors.text }]}>{user?.name}</Text>
                <Text style={[styles.profileEmail, { color: colors.textSecondary }]}>{user?.email}</Text>
                <TouchableOpacity
                  style={styles.editProfileButton}
                  onPress={() => setIsEditing(true)}
                >
                  <Ionicons name="pencil" size={16} color={colors.pirateRed} />
                  <Text style={[styles.editProfileText, { color: colors.pirateRed }]}>Edit Profile</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </Animatable.View>

        {/* Preferences */}
        <Animatable.View animation="fadeInUp" delay={200} style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>⚙️ Crew Preferences</Text>
          
          {/* Favorite Crew Member */}
          <View style={[styles.preferenceCard, { backgroundColor: colors.surface }]}>
            <Text style={[styles.preferenceTitle, { color: colors.text }]}>Favorite Crew Member</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.crewOptions}>
              {crewMembers.map((member) => (
                <TouchableOpacity
                  key={member.id}
                  style={[
                    styles.crewOption,
                    {
                      backgroundColor: user?.preferences.favoriteCrewMember === member.id ? colors.pirateRed : colors.background,
                    }
                  ]}
                  onPress={() => updateProfile({
                    preferences: { ...user?.preferences, favoriteCrewMember: member.id }
                  })}
                >
                  <Text style={styles.crewEmoji}>{member.emoji}</Text>
                  <Text style={[
                    styles.crewOptionText,
                    { color: user?.preferences.favoriteCrewMember === member.id ? 'white' : colors.text }
                  ]}>
                    {member.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* Travel Style */}
          <View style={[styles.preferenceCard, { backgroundColor: colors.surface }]}>
            <Text style={[styles.preferenceTitle, { color: colors.text }]}>Travel Style</Text>
            <View style={styles.travelStyles}>
              {travelStyles.map((style) => (
                <TouchableOpacity
                  key={style.id}
                  style={[
                    styles.travelStyleOption,
                    {
                      backgroundColor: user?.preferences.travelStyle === style.id ? colors.treasureGold + '20' : 'transparent',
                      borderColor: user?.preferences.travelStyle === style.id ? colors.treasureGold : colors.border,
                    }
                  ]}
                  onPress={() => updateProfile({
                    preferences: { ...user?.preferences, travelStyle: style.id as any }
                  })}
                >
                  <Text style={styles.travelStyleEmoji}>{style.emoji}</Text>
                  <Text style={[styles.travelStyleName, { color: colors.text }]}>{style.name}</Text>
                  <Text style={[styles.travelStyleDesc, { color: colors.textSecondary }]}>
                    {style.description}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </Animatable.View>

        {/* Settings */}
        <Animatable.View animation="fadeInUp" delay={400} style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>🔧 Settings</Text>
          
          <View style={[styles.settingsSection, { backgroundColor: colors.surface }]}>
            <View style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Ionicons name="notifications" size={20} color={colors.text} />
                <Text style={[styles.settingLabel, { color: colors.text }]}>Notifications</Text>
              </View>
              <Switch
                value={user?.preferences.notifications}
                onValueChange={(value) => updateProfile({
                  preferences: { ...user?.preferences, notifications: value }
                })}
              />
            </View>

            <View style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Ionicons name="location" size={20} color={colors.text} />
                <Text style={[styles.settingLabel, { color: colors.text }]}>Location Services</Text>
              </View>
              <Switch
                value={user?.preferences.location}
                onValueChange={(value) => updateProfile({
                  preferences: { ...user?.preferences, location: value }
                })}
              />
            </View>

            <View style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Ionicons name={isDark ? 'moon' : 'sunny'} size={20} color={colors.text} />
                <Text style={[styles.settingLabel, { color: colors.text }]}>
                  {isDark ? 'Dark' : 'Light'} Mode
                </Text>
              </View>
              <Switch value={isDark} onValueChange={toggleTheme} />
            </View>
          </View>
        </Animatable.View>

        {/* Actions */}
        <Animatable.View animation="fadeInUp" delay={600} style={styles.section}>
          <TouchableOpacity
            style={[styles.actionButton, styles.logoutButton, { backgroundColor: colors.error }]}
            onPress={handleLogout}
          >
            <Ionicons name="log-out" size={20} color="white" />
            <Text style={styles.actionButtonText}>Leave the Crew</Text>
          </TouchableOpacity>
        </Animatable.View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  authContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  authHeader: {
    alignItems: 'center',
    marginBottom: 40,
  },
  pirateFlag: {
    fontSize: 64,
    marginBottom: 16,
  },
  authTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  authSubtitle: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
  authContent: {
    width: '100%',
    alignItems: 'center',
  },
  loginButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 24,
    marginBottom: 40,
    gap: 8,
  },
  loginButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  features: {
    width: '100%',
    gap: 16,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  featureText: {
    flex: 1,
    fontSize: 14,
  },
  authForm: {
    width: '100%',
  },
  formLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  formInput: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    fontSize: 16,
  },
  formButton: {
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 16,
  },
  formButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  linkText: {
    fontSize: 14,
    textAlign: 'center',
  },
  cancelButton: {
    marginTop: 16,
    alignItems: 'center',
  },
  profileHeader: {
    flexDirection: 'row',
    padding: 20,
    borderRadius: 16,
    marginBottom: 24,
    alignItems: 'center',
  },
  avatarContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  avatarText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 14,
    marginBottom: 8,
  },
  editProfileButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  editProfileText: {
    fontSize: 12,
    fontWeight: '600',
  },
  editingContainer: {
    flex: 1,
  },
  editInput: {
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    fontSize: 14,
  },
  editActions: {
    flexDirection: 'row',
    gap: 8,
  },
  editButton: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: 'center',
  },
  editButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  preferenceCard: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  preferenceTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  crewOptions: {
    marginHorizontal: -16,
    paddingHorizontal: 16,
  },
  crewOption: {
    alignItems: 'center',
    padding: 8,
    borderRadius: 8,
    marginRight: 8,
    minWidth: 60,
  },
  crewEmoji: {
    fontSize: 20,
    marginBottom: 4,
  },
  crewOptionText: {
    fontSize: 10,
    fontWeight: '600',
  },
  travelStyles: {
    gap: 12,
  },
  travelStyleOption: {
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
  },
  travelStyleEmoji: {
    fontSize: 20,
    marginBottom: 4,
  },
  travelStyleName: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  travelStyleDesc: {
    fontSize: 12,
    lineHeight: 16,
  },
  settingsSection: {
    borderRadius: 12,
    padding: 4,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 12,
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  settingLabel: {
    fontSize: 14,
    fontWeight: '500',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
  },
  logoutButton: {
    marginTop: 20,
  },
  actionButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});