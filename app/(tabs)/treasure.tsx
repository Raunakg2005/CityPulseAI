import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  RefreshControl,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';

import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

export default function TreasureMapScreen() {
  const { colors } = useTheme();
  const { user, removeFromTreasureMap } = useAuth();
  const [refreshing, setRefreshing] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Treasures', icon: 'apps', count: user?.treasureMap.length || 0 },
    { id: 'restaurant', name: 'Food', icon: 'restaurant', count: 0 },
    { id: 'landmark', name: 'Landmarks', icon: 'location', count: 0 },
    { id: 'shopping', name: 'Shopping', icon: 'bag', count: 0 },
    { id: 'entertainment', name: 'Fun', icon: 'game-controller', count: 0 },
  ];

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  }, []);

  const handleRemovePlace = (placeId: string, placeName: string) => {
    Alert.alert(
      'Remove Treasure',
      `Are you sure you want to remove "${placeName}" from your treasure map?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Remove', style: 'destructive', onPress: () => removeFromTreasureMap(placeId) },
      ]
    );
  };

  const CategoryFilter = () => (
    <View style={styles.categoryContainer}>
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={categories}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => setSelectedCategory(item.id)}
            style={[
              styles.categoryButton,
              {
                backgroundColor: selectedCategory === item.id ? colors.pirateRed : colors.surface,
                borderColor: colors.border,
              }
            ]}
          >
            <Ionicons
              name={item.icon as any}
              size={16}
              color={selectedCategory === item.id ? 'white' : colors.pirateRed}
            />
            <Text style={[
              styles.categoryText,
              { color: selectedCategory === item.id ? 'white' : colors.text }
            ]}>
              {item.name}
            </Text>
            {item.count > 0 && (
              <View style={[styles.categoryBadge, { backgroundColor: colors.treasureGold }]}>
                <Text style={styles.categoryBadgeText}>{item.count}</Text>
              </View>
            )}
          </TouchableOpacity>
        )}
        keyExtractor={(item) => item.id}
      />
    </View>
  );

  const TreasureCard = ({ place }: { place: any }) => (
    <Animatable.View animation="fadeInUp" style={[styles.treasureCard, { backgroundColor: colors.surface }]}>
      <View style={styles.treasureHeader}>
        <View style={styles.treasureInfo}>
          <Text style={[styles.treasureName, { color: colors.text }]}>{place.name}</Text>
          <Text style={[styles.treasureAddress, { color: colors.textSecondary }]}>
            {place.address}
          </Text>
          <Text style={[styles.treasureCategory, { color: colors.pirateRed }]}>
            {place.category.toUpperCase()}
          </Text>
        </View>
        
        <TouchableOpacity
          onPress={() => handleRemovePlace(place.id, place.name)}
          style={styles.removeButton}
        >
          <Ionicons name="trash-outline" size={20} color={colors.error} />
        </TouchableOpacity>
      </View>

      {place.notes && (
        <View style={[styles.notesContainer, { backgroundColor: colors.background }]}>
          <Text style={[styles.notesText, { color: colors.textSecondary }]}>
            "{place.notes}"
          </Text>
        </View>
      )}

      <View style={styles.treasureFooter}>
        <Text style={[styles.addedDate, { color: colors.textSecondary }]}>
          Added {new Date(place.addedAt).toLocaleDateString()}
        </Text>
        
        <View style={styles.treasureActions}>
          <TouchableOpacity style={[styles.actionButton, { backgroundColor: colors.oceanBlue }]}>
            <Ionicons name="navigate" size={16} color="white" />
            <Text style={styles.actionButtonText}>Navigate</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={[styles.actionButton, { backgroundColor: colors.treasureGold }]}>
            <Ionicons name="share" size={16} color="white" />
            <Text style={styles.actionButtonText}>Share</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Animatable.View>
  );

  const EmptyTreasureMap = () => (
    <View style={styles.emptyContainer}>
      <Animatable.View animation="bounceIn" style={styles.emptyIconContainer}>
        <Text style={styles.emptyIcon}>🗺️</Text>
      </Animatable.View>
      
      <Text style={[styles.emptyTitle, { color: colors.text }]}>
        Your Treasure Map is Empty!
      </Text>
      
      <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>
        Start exploring Mumbai and save your favorite places to build your personal treasure map.
        Every great pirate needs to mark their discoveries! 🏴‍☠️
      </Text>
      
      <TouchableOpacity style={[styles.exploreButton, { backgroundColor: colors.pirateRed }]}>
        <Ionicons name="map" size={20} color="white" />
        <Text style={styles.exploreButtonText}>Start Exploring</Text>
      </TouchableOpacity>
    </View>
  );

  const TreasureStats = () => (
    <View style={[styles.statsContainer, { backgroundColor: colors.surface }]}>
      <View style={styles.statItem}>
        <Text style={[styles.statNumber, { color: colors.pirateRed }]}>
          {user?.treasureMap.length || 0}
        </Text>
        <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Treasures</Text>
      </View>
      
      <View style={styles.statDivider} />
      
      <View style={styles.statItem}>
        <Text style={[styles.statNumber, { color: colors.treasureGold }]}>
          {categories.reduce((sum, cat) => sum + cat.count, 0)}
        </Text>
        <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Categories</Text>
      </View>
      
      <View style={styles.statDivider} />
      
      <View style={styles.statItem}>
        <Text style={[styles.statNumber, { color: colors.oceanBlue }]}>
          {user?.treasureMap.length ? Math.floor(Math.random() * 50) + 10 : 0}km
        </Text>
        <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Explored</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: colors.text }]}>
          💎 Your Treasure Map
        </Text>
        <Text style={[styles.headerSubtitle, { color: colors.textSecondary }]}>
          Saved places and favorite discoveries
        </Text>
      </View>

      {/* Stats */}
      {(user?.treasureMap.length || 0) > 0 && <TreasureStats />}

      {/* Category Filter */}
      <CategoryFilter />

      {/* Treasure List */}
      <FlatList
        data={user?.treasureMap || []}
        renderItem={({ item }) => <TreasureCard place={item} />}
        keyExtractor={(item) => item.id}
        style={styles.treasureList}
        contentContainerStyle={styles.treasureListContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.pirateRed}
          />
        }
        ListEmptyComponent={EmptyTreasureMap}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingBottom: 10,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    fontSize: 14,
    marginTop: 4,
  },
  statsContainer: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 16,
    borderRadius: 12,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  statLabel: {
    fontSize: 12,
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    backgroundColor: '#E5E7EB',
    marginHorizontal: 16,
  },
  categoryContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    marginRight: 8,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 6,
  },
  categoryBadge: {
    marginLeft: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
    minWidth: 16,
    alignItems: 'center',
  },
  categoryBadgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: 'white',
  },
  treasureList: {
    flex: 1,
  },
  treasureListContent: {
    padding: 20,
    paddingTop: 0,
  },
  treasureCard: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  treasureHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  treasureInfo: {
    flex: 1,
  },
  treasureName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  treasureAddress: {
    fontSize: 14,
    marginBottom: 6,
  },
  treasureCategory: {
    fontSize: 12,
    fontWeight: '600',
  },
  removeButton: {
    padding: 8,
  },
  notesContainer: {
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  notesText: {
    fontSize: 14,
    fontStyle: 'italic',
  },
  treasureFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  addedDate: {
    fontSize: 12,
  },
  treasureActions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    gap: 4,
  },
  actionButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyIconContainer: {
    marginBottom: 20,
  },
  emptyIcon: {
    fontSize: 64,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
    paddingHorizontal: 20,
  },
  exploreButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 24,
    gap: 8,
  },
  exploreButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});