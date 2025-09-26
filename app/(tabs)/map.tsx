import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Alert,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MapView, { Marker, Polyline, PROVIDER_GOOGLE } from 'react-native-maps';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';

import { useTheme } from '../context/ThemeContext';
import { useLocation } from '../context/LocationContext';
import { useAI } from '../context/AIContext';

const { width, height } = Dimensions.get('window');

// Mumbai coordinates and popular locations
const MUMBAI_REGION = {
  latitude: 19.0760,
  longitude: 72.8777,
  latitudeDelta: 0.0922,
  longitudeDelta: 0.0421,
};

const POPULAR_PLACES = [
  {
    id: 'gateway',
    name: 'Gateway of India',
    coordinate: { latitude: 18.9220, longitude: 72.8347 },
    description: 'Iconic arch monument overlooking the Arabian Sea',
    category: 'landmark',
  },
  {
    id: 'marine-drive',
    name: 'Marine Drive',
    coordinate: { latitude: 18.9404, longitude: 72.8234 },
    description: 'Queen\'s Necklace - Beautiful seaside promenade',
    category: 'attraction',
  },
  {
    id: 'crawford-market',
    name: 'Crawford Market',
    coordinate: { latitude: 18.9467, longitude: 72.8342 },
    description: 'Historic market for shopping and local goods',
    category: 'shopping',
  },
  {
    id: 'chhatrapati',
    name: 'Chhatrapati Shivaji Terminus',
    coordinate: { latitude: 18.9398, longitude: 72.8355 },
    description: 'UNESCO World Heritage railway station',
    category: 'transport',
  },
];

export default function MapScreen() {
  const { colors, isDark } = useTheme();
  const { currentLocation, requestLocationPermission } = useLocation();
  const { sendMessage } = useAI();
  
  const mapRef = useRef<MapView>(null);
  const [selectedPlace, setSelectedPlace] = useState<any>(null);
  const [searchText, setSearchText] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [route, setRoute] = useState<any>(null);
  
  useEffect(() => {
    if (currentLocation && mapRef.current) {
      mapRef.current.animateToRegion({
        latitude: currentLocation.coords.latitude,
        longitude: currentLocation.coords.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      });
    }
  }, [currentLocation]);

  const customMapStyle = isDark ? [
    {
      elementType: 'geometry',
      stylers: [{ color: '#1F2937' }],
    },
    {
      elementType: 'labels.text.stroke',
      stylers: [{ color: '#1F2937' }],
    },
    {
      elementType: 'labels.text.fill',
      stylers: [{ color: '#F9FAFB' }],
    },
    {
      featureType: 'water',
      elementType: 'geometry',
      stylers: [{ color: '#1E40AF' }],
    },
  ] : [];

  const handleLocationPress = () => {
    if (currentLocation) {
      mapRef.current?.animateToRegion({
        latitude: currentLocation.coords.latitude,
        longitude: currentLocation.coords.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      });
    } else {
      requestLocationPermission();
    }
  };

  const handlePlaceSelect = (place: any) => {
    setSelectedPlace(place);
    mapRef.current?.animateToRegion({
      ...place.coordinate,
      latitudeDelta: 0.005,
      longitudeDelta: 0.005,
    });
  };

  const handleGetDirections = async (place: any) => {
    if (!currentLocation) {
      Alert.alert('Location Required', 'Please enable location to get directions');
      return;
    }

    // Simulate route calculation
    const mockRoute = [
      {
        latitude: currentLocation.coords.latitude,
        longitude: currentLocation.coords.longitude,
      },
      {
        latitude: (currentLocation.coords.latitude + place.coordinate.latitude) / 2,
        longitude: (currentLocation.coords.longitude + place.coordinate.longitude) / 2,
      },
      place.coordinate,
    ];

    setRoute(mockRoute);
    
    // Ask AI for route details
    await sendMessage(`Get directions to ${place.name} from my current location`);
  };

  const SearchBar = () => (
    <Animatable.View
      animation={showSearch ? 'slideInDown' : 'slideOutUp'}
      style={[styles.searchContainer, { backgroundColor: colors.surface }]}
    >
      <TextInput
        style={[styles.searchInput, { color: colors.text }]}
        placeholder="Search places in Mumbai..."
        placeholderTextColor={colors.textSecondary}
        value={searchText}
        onChangeText={setSearchText}
        autoFocus={showSearch}
      />
      <TouchableOpacity onPress={() => setShowSearch(false)}>
        <Ionicons name="close" size={24} color={colors.textSecondary} />
      </TouchableOpacity>
    </Animatable.View>
  );

  const PlaceCard = ({ place }: { place: any }) => (
    <Animatable.View
      animation="slideInUp"
      style={[styles.placeCard, { backgroundColor: colors.surface }]}
    >
      <View style={styles.placeHeader}>
        <Text style={[styles.placeName, { color: colors.text }]}>{place.name}</Text>
        <TouchableOpacity
          onPress={() => setSelectedPlace(null)}
          style={styles.closeButton}
        >
          <Ionicons name="close" size={20} color={colors.textSecondary} />
        </TouchableOpacity>
      </View>
      
      <Text style={[styles.placeDescription, { color: colors.textSecondary }]}>
        {place.description}
      </Text>
      
      <View style={styles.placeActions}>
        <TouchableOpacity
          style={[styles.actionButton, { backgroundColor: colors.pirateRed }]}
          onPress={() => handleGetDirections(place)}
        >
          <Ionicons name="navigate" size={16} color="white" />
          <Text style={styles.actionButtonText}>Directions</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.actionButton, { backgroundColor: colors.treasureGold }]}
          onPress={() => sendMessage(`Tell me more about ${place.name}`)}
        >
          <Ionicons name="information-circle" size={16} color="white" />
          <Text style={styles.actionButtonText}>Ask Crew</Text>
        </TouchableOpacity>
      </View>
    </Animatable.View>
  );

  const FloatingControls = () => (
    <View style={styles.floatingControls}>
      <TouchableOpacity
        style={[styles.floatingButton, { backgroundColor: colors.surface }]}
        onPress={() => setShowSearch(!showSearch)}
      >
        <Ionicons name="search" size={20} color={colors.pirateRed} />
      </TouchableOpacity>
      
      <TouchableOpacity
        style={[styles.floatingButton, { backgroundColor: colors.surface }]}
        onPress={handleLocationPress}
      >
        <Ionicons name="locate" size={20} color={colors.oceanBlue} />
      </TouchableOpacity>
      
      {route && (
        <TouchableOpacity
          style={[styles.floatingButton, { backgroundColor: colors.treasureGold }]}
          onPress={() => setRoute(null)}
        >
          <Ionicons name="close" size={20} color="white" />
        </TouchableOpacity>
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <MapView
        ref={mapRef}
        style={styles.map}
        provider={PROVIDER_GOOGLE}
        initialRegion={MUMBAI_REGION}
        customMapStyle={customMapStyle}
        showsUserLocation={!!currentLocation}
        showsMyLocationButton={false}
        showsCompass={false}
        onPress={() => {
          setSelectedPlace(null);
          setShowSearch(false);
        }}
      >
        {/* Popular Places Markers */}
        {POPULAR_PLACES.map((place) => (
          <Marker
            key={place.id}
            coordinate={place.coordinate}
            onPress={() => handlePlaceSelect(place)}
          >
            <View style={[styles.markerContainer, { backgroundColor: colors.pirateRed }]}>
              <Text style={styles.markerText}>
                {place.category === 'landmark' ? '🏛️' : 
                 place.category === 'attraction' ? '🌟' :
                 place.category === 'shopping' ? '🛍️' : '🚂'}
              </Text>
            </View>
          </Marker>
        ))}
        
        {/* Route Polyline */}
        {route && (
          <Polyline
            coordinates={route}
            strokeColor={colors.pirateRed}
            strokeWidth={4}
            lineDashPattern={[10, 5]}
          />
        )}
      </MapView>

      {/* Search Bar */}
      {showSearch && <SearchBar />}

      {/* Floating Controls */}
      <FloatingControls />

      {/* Place Details Card */}
      {selectedPlace && <PlaceCard place={selectedPlace} />}

      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.surface + 'E6' }]}>
        <Text style={[styles.headerTitle, { color: colors.text }]}>
          🧭 The Grand Line
        </Text>
        <Text style={[styles.headerSubtitle, { color: colors.textSecondary }]}>
          Navigate Mumbai like a true pirate
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    padding: 16,
    paddingTop: 60,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    fontSize: 12,
    marginTop: 2,
  },
  searchContainer: {
    position: 'absolute',
    top: 120,
    left: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    marginRight: 8,
  },
  floatingControls: {
    position: 'absolute',
    right: 16,
    top: 200,
    gap: 12,
  },
  floatingButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  markerContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  markerText: {
    fontSize: 16,
  },
  placeCard: {
    position: 'absolute',
    bottom: 100,
    left: 16,
    right: 16,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  placeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  placeName: {
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
  },
  closeButton: {
    padding: 4,
  },
  placeDescription: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 16,
  },
  placeActions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 8,
    gap: 6,
  },
  actionButtonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 14,
  },
});