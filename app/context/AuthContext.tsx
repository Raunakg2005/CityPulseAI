import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Keychain from 'react-native-keychain';

interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  preferences: {
    favoriteCrewMember: string;
    travelStyle: 'adventure' | 'efficient' | 'scenic' | 'social';
    notifications: boolean;
    location: boolean;
  };
  treasureMap: SavedPlace[];
}

interface SavedPlace {
  id: string;
  name: string;
  location: {
    latitude: number;
    longitude: number;
  };
  address: string;
  category: string;
  notes?: string;
  addedAt: Date;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, otp: string) => Promise<boolean>;
  sendOTP: (email: string) => Promise<boolean>;
  logout: () => Promise<void>;
  updateProfile: (updates: Partial<User>) => Promise<void>;
  addToTreasureMap: (place: Omit<SavedPlace, 'id' | 'addedAt'>) => Promise<void>;
  removeFromTreasureMap: (placeId: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

const USER_STORAGE_KEY = '@citypulse/user';
const TOKEN_SERVICE = 'citypulse_token';

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const credentials = await Keychain.getInternetCredentials(TOKEN_SERVICE);
      if (credentials) {
        const userData = await AsyncStorage.getItem(USER_STORAGE_KEY);
        if (userData) {
          setUser(JSON.parse(userData));
        }
      }
    } catch (error) {
      console.error('Error checking auth status:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const sendOTP = async (email: string): Promise<boolean> => {
    try {
      // Simulate OTP sending - replace with actual API call
      console.log(`Sending OTP to ${email}`);
      // In real app, call your backend API here
      return true;
    } catch (error) {
      console.error('Error sending OTP:', error);
      return false;
    }
  };

  const login = async (email: string, otp: string): Promise<boolean> => {
    try {
      // Simulate login - replace with actual API call
      if (otp === '123456') { // Demo OTP
        const mockUser: User = {
          id: '1',
          name: email.split('@')[0],
          email,
          preferences: {
            favoriteCrewMember: 'luffy',
            travelStyle: 'adventure',
            notifications: true,
            location: true,
          },
          treasureMap: [],
        };

        await Keychain.setInternetCredentials(TOKEN_SERVICE, email, 'demo_token');
        await AsyncStorage.setItem(USER_STORAGE_KEY, JSON.stringify(mockUser));
        setUser(mockUser);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error during login:', error);
      return false;
    }
  };

  const logout = async () => {
    try {
      await Keychain.resetInternetCredentials(TOKEN_SERVICE);
      await AsyncStorage.removeItem(USER_STORAGE_KEY);
      setUser(null);
    } catch (error) {
      console.error('Error during logout:', error);
    }
  };

  const updateProfile = async (updates: Partial<User>) => {
    if (!user) return;

    try {
      const updatedUser = { ...user, ...updates };
      await AsyncStorage.setItem(USER_STORAGE_KEY, JSON.stringify(updatedUser));
      setUser(updatedUser);
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  const addToTreasureMap = async (place: Omit<SavedPlace, 'id' | 'addedAt'>) => {
    if (!user) return;

    try {
      const newPlace: SavedPlace = {
        ...place,
        id: Date.now().toString(),
        addedAt: new Date(),
      };

      const updatedTreasureMap = [...user.treasureMap, newPlace];
      await updateProfile({ treasureMap: updatedTreasureMap });
    } catch (error) {
      console.error('Error adding to treasure map:', error);
    }
  };

  const removeFromTreasureMap = async (placeId: string) => {
    if (!user) return;

    try {
      const updatedTreasureMap = user.treasureMap.filter(place => place.id !== placeId);
      await updateProfile({ treasureMap: updatedTreasureMap });
    } catch (error) {
      console.error('Error removing from treasure map:', error);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        sendOTP,
        logout,
        updateProfile,
        addToTreasureMap,
        removeFromTreasureMap,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};