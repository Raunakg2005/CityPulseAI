import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';

import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useLocation } from '../context/LocationContext';
import { useAI } from '../context/AIContext';

const { width, height } = Dimensions.get('window');

export default function HomeScreen() {
  const { colors, isDark, toggleTheme } = useTheme();
  const { user, isAuthenticated } = useAuth();
  const { currentLocation, requestLocationPermission } = useLocation();
  const { crewMembers, activeGoals, isMonitoring, startMonitoring } = useAI();
  const [refreshing, setRefreshing] = useState(false);
  const [weatherData, setWeatherData] = useState(null);

  useEffect(() => {
    if (isAuthenticated && currentLocation) {
      startMonitoring();
    }
  }, [isAuthenticated, currentLocation]);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    // Simulate refresh
    setTimeout(() => setRefreshing(false), 2000);
  }, []);

  const QuickActionCard = ({ icon, title, subtitle, onPress, color }: any) => (
    <TouchableOpacity onPress={onPress} style={[styles.quickActionCard, { backgroundColor: colors.surface }]}>
      <View style={[styles.quickActionIcon, { backgroundColor: color + '20' }]}>
        <Ionicons name={icon} size={24} color={color} />
      </View>
      <Text style={[styles.quickActionTitle, { color: colors.text }]}>{title}</Text>
      <Text style={[styles.quickActionSubtitle, { color: colors.textSecondary }]}>{subtitle}</Text>
    </TouchableOpacity>
  );

  const CrewMemberCard = ({ member, isActive }: any) => (
    <TouchableOpacity style={[styles.crewCard, { backgroundColor: colors.surface }]}>
      <Text style={styles.crewAvatar}>{member.avatar}</Text>
      <Text style={[styles.crewName, { color: colors.text }]}>{member.name.split(' ')[0]}</Text>
      <View style={[styles.crewStatus, { backgroundColor: isActive ? colors.success : colors.textSecondary }]} />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        style={styles.scrollView}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={[styles.greeting, { color: colors.textSecondary }]}>
              {isAuthenticated ? `Welcome back, ${user?.name}!` : 'Welcome aboard!'}
            </Text>
            <Text style={[styles.title, { color: colors.text }]}>
              🏴‍☠️ Ready for Adventure?
            </Text>
          </View>
          
          <View style={styles.headerActions}>
            <TouchableOpacity onPress={toggleTheme} style={[styles.headerButton, { backgroundColor: colors.surface }]}>
              <Ionicons name={isDark ? 'sunny' : 'moon'} size={20} color={colors.text} />
            </TouchableOpacity>
            
            {!isAuthenticated && (
              <TouchableOpacity style={[styles.headerButton, { backgroundColor: colors.pirateRed }]}>
                <Ionicons name="person-add" size={20} color="white" />
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Hero Section */}
        <Animatable.View animation="fadeInUp" delay={200} style={styles.heroSection}>
          <LinearGradient
            colors={isDark ? [colors.pirateRed + '40', colors.oceanBlue + '40'] : [colors.pirateRed + '20', colors.oceanBlue + '20']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.heroGradient}
          >
            <Text style={[styles.heroTitle, { color: colors.text }]}>
              Navigate Mumbai Like a True Pirate!
            </Text>
            <Text style={[styles.heroSubtitle, { color: colors.textSecondary }]}>
              Your AI crew is ready to help you discover hidden treasures, find the best routes, and avoid dangers in the city.
            </Text>
            
            {!currentLocation && (
              <TouchableOpacity
                onPress={requestLocationPermission}
                style={[styles.heroButton, { backgroundColor: colors.pirateRed }]}
              >
                <Ionicons name="location" size={20} color="white" />
                <Text style={styles.heroButtonText}>Enable Location</Text>
              </TouchableOpacity>
            )}
          </LinearGradient>
        </Animatable.View>

        {/* Quick Actions */}
        <Animatable.View animation="fadeInUp" delay={400} style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>⚡ Quick Actions</Text>
          <View style={styles.quickActionsGrid}>
            <QuickActionCard
              icon="map"
              title="Explore Map"
              subtitle="Navigate the Grand Line"
              color={colors.oceanBlue}
              onPress={() => {}}
            />
            <QuickActionCard
              icon="chatbubbles"
              title="Ask Crew"
              subtitle="Chat with AI agents"
              color={colors.pirateRed}
              onPress={() => {}}
            />
            <QuickActionCard
              icon="restaurant"
              title="Find Food"
              subtitle="Discover local cuisine"
              color={colors.treasureGold}
              onPress={() => {}}
            />
            <QuickActionCard
              icon="heart"
              title="Treasures"
              subtitle="Your saved places"
              color="#FF69B4"
              onPress={() => {}}
            />
          </View>
        </Animatable.View>

        {/* AI Crew Status */}
        <Animatable.View animation="fadeInUp" delay={600} style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>🏴‍☠️ Your AI Crew</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.crewContainer}>
            {crewMembers.map((member, index) => (
              <CrewMemberCard
                key={member.id}
                member={member}
                isActive={isMonitoring && index < 3} // Show first 3 as active when monitoring
              />
            ))}
          </ScrollView>
        </Animatable.View>

        {/* Active Goals */}
        {activeGoals.length > 0 && (
          <Animatable.View animation="fadeInUp" delay={800} style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>🎯 Active Adventures</Text>
            {activeGoals.slice(0, 3).map((goal) => (
              <View key={goal.id} style={[styles.goalCard, { backgroundColor: colors.surface }]}>
                <View style={styles.goalHeader}>
                  <Text style={[styles.goalTitle, { color: colors.text }]}>{goal.description}</Text>
                  <View style={[styles.goalStatus, { backgroundColor: colors.success }]} />
                </View>
                <Text style={[styles.goalCrew, { color: colors.textSecondary }]}>
                  Assigned to: {goal.assignedCrew.join(', ')}
                </Text>
              </View>
            ))}
          </Animatable.View>
        )}

        {/* Weather & City Info */}
        <Animatable.View animation="fadeInUp" delay={1000} style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>🌤️ Mumbai Today</Text>
          <View style={[styles.weatherCard, { backgroundColor: colors.surface }]}>
            <View style={styles.weatherInfo}>
              <Text style={[styles.weatherTemp, { color: colors.text }]}>28°C</Text>
              <Text style={[styles.weatherDesc, { color: colors.textSecondary }]}>Partly Cloudy</Text>
              <Text style={[styles.weatherLocation, { color: colors.textSecondary }]}>Marine Drive, Mumbai</Text>
            </View>
            <View style={styles.weatherIcon}>
              <Ionicons name="partly-sunny" size={48} color={colors.treasureGold} />
            </View>
          </View>
        </Animatable.View>

        {/* Bottom Padding */}
        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  greeting: {
    fontSize: 14,
    fontWeight: '500',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 4,
  },
  headerActions: {
    flexDirection: 'row',
    gap: 10,
  },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroSection: {
    marginHorizontal: 20,
    marginVertical: 15,
  },
  heroGradient: {
    borderRadius: 16,
    padding: 24,
  },
  heroTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  heroSubtitle: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 20,
  },
  heroButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 24,
    gap: 8,
  },
  heroButtonText: {
    color: 'white',
    fontWeight: '600',
  },
  section: {
    marginHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  quickActionCard: {
    width: (width - 56) / 2,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  quickActionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  quickActionTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  quickActionSubtitle: {
    fontSize: 12,
    textAlign: 'center',
  },
  crewContainer: {
    marginHorizontal: -20,
    paddingHorizontal: 20,
  },
  crewCard: {
    width: 80,
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
    marginRight: 12,
  },
  crewAvatar: {
    fontSize: 24,
    marginBottom: 8,
  },
  crewName: {
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 8,
  },
  crewStatus: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  goalCard: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  goalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  goalTitle: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
  },
  goalStatus: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginLeft: 8,
  },
  goalCrew: {
    fontSize: 12,
  },
  weatherCard: {
    flexDirection: 'row',
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
  },
  weatherInfo: {
    flex: 1,
  },
  weatherTemp: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  weatherDesc: {
    fontSize: 16,
    marginBottom: 4,
  },
  weatherLocation: {
    fontSize: 14,
  },
  weatherIcon: {
    marginLeft: 16,
  },
});