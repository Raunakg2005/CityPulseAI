import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import * as Location from 'expo-location';

interface LocationContextType {
  currentLocation: Location.LocationObject | null;
  isLocationEnabled: boolean;
  locationError: string | null;
  requestLocationPermission: () => Promise<boolean>;
  startLocationTracking: () => Promise<void>;
  stopLocationTracking: () => void;
  nearbyPlaces: NearbyPlace[];
  searchNearby: (category: string, radius?: number) => Promise<NearbyPlace[]>;
}

interface NearbyPlace {
  id: string;
  name: string;
  category: string;
  location: {
    latitude: number;
    longitude: number;
  };
  address: string;
  distance: number;
  rating?: number;
  isOpen?: boolean;
}

const LocationContext = createContext<LocationContextType | undefined>(undefined);

export const useLocation = () => {
  const context = useContext(LocationContext);
  if (!context) {
    throw new Error('useLocation must be used within a LocationProvider');
  }
  return context;
};

export const LocationProvider = ({ children }: { children: ReactNode }) => {
  const [currentLocation, setCurrentLocation] = useState<Location.LocationObject | null>(null);
  const [isLocationEnabled, setIsLocationEnabled] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [nearbyPlaces, setNearbyPlaces] = useState<NearbyPlace[]>([]);
  const [locationSubscription, setLocationSubscription] = useState<Location.LocationSubscription | null>(null);

  useEffect(() => {
    checkLocationPermission();
    
    return () => {
      if (locationSubscription) {
        locationSubscription.remove();
      }
    };
  }, []);

  const checkLocationPermission = async () => {
    try {
      const { status } = await Location.getForegroundPermissionsAsync();
      setIsLocationEnabled(status === 'granted');
      
      if (status === 'granted') {
        const location = await Location.getCurrentPositionAsync({});
        setCurrentLocation(location);
        setLocationError(null);
      }
    } catch (error) {
      console.error('Error checking location permission:', error);
      setLocationError('Failed to check location permissions');
    }
  };

  const requestLocationPermission = async (): Promise<boolean> => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      setIsLocationEnabled(status === 'granted');
      
      if (status === 'granted') {
        const location = await Location.getCurrentPositionAsync({});
        setCurrentLocation(location);
        setLocationError(null);
        return true;
      } else {
        setLocationError('Location permission denied');
        return false;
      }
    } catch (error) {
      console.error('Error requesting location permission:', error);
      setLocationError('Failed to request location permission');
      return false;
    }
  };

  const startLocationTracking = async () => {
    if (!isLocationEnabled) {
      const granted = await requestLocationPermission();
      if (!granted) return;
    }

    try {
      const subscription = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.Balanced,
          timeInterval: 10000, // Update every 10 seconds
          distanceInterval: 50, // Update every 50 meters
        },
        (location) => {
          setCurrentLocation(location);
          setLocationError(null);
        }
      );
      
      setLocationSubscription(subscription);
    } catch (error) {
      console.error('Error starting location tracking:', error);
      setLocationError('Failed to start location tracking');
    }
  };

  const stopLocationTracking = () => {
    if (locationSubscription) {
      locationSubscription.remove();
      setLocationSubscription(null);
    }
  };

  const searchNearby = async (category: string, radius: number = 1000): Promise<NearbyPlace[]> => {
    if (!currentLocation) {
      throw new Error('Current location not available');
    }

    try {
      // In a real app, this would call a places API like Google Places
      // For now, we'll return mock data for Mumbai
      const mockPlaces: NearbyPlace[] = [
        {
          id: '1',
          name: 'Gateway of India',
          category: 'landmark',
          location: { latitude: 18.9220, longitude: 72.8347 },
          address: 'Apollo Bandar, Colaba, Mumbai',
          distance: 500,
          rating: 4.5,
          isOpen: true,
        },
        {
          id: '2',
          name: 'Marine Drive',
          category: 'attraction',
          location: { latitude: 18.9404, longitude: 72.8234 },
          address: 'Netaji Subhash Chandra Bose Rd, Mumbai',
          distance: 800,
          rating: 4.7,
          isOpen: true,
        },
        {
          id: '3',
          name: 'Crawford Market',
          category: 'shopping',
          location: { latitude: 18.9467, longitude: 72.8342 },
          address: 'Dadabhai Naoroji Rd, Fort, Mumbai',
          distance: 1200,
          rating: 4.2,
          isOpen: true,
        },
      ];

      setNearbyPlaces(mockPlaces);
      return mockPlaces;
    } catch (error) {
      console.error('Error searching nearby places:', error);
      return [];
    }
  };

  return (
    <LocationContext.Provider
      value={{
        currentLocation,
        isLocationEnabled,
        locationError,
        requestLocationPermission,
        startLocationTracking,
        stopLocationTracking,
        nearbyPlaces,
        searchNearby,
      }}
    >
      {children}
    </LocationContext.Provider>
  );
};