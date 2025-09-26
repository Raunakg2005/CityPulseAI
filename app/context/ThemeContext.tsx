import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { ColorSchemeName, useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface ThemeContextType {
  isDark: boolean;
  colorScheme: ColorSchemeName;
  toggleTheme: () => void;
  colors: {
    // One Piece themed colors
    pirateRed: string;
    oceanBlue: string;
    treasureGold: string;
    parchment: string;
    ink: string;
    seaFoam: string;
    // Adaptive colors
    background: string;
    surface: string;
    primary: string;
    text: string;
    textSecondary: string;
    border: string;
    success: string;
    warning: string;
    error: string;
  };
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

const THEME_STORAGE_KEY = '@citypulse/theme';

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const systemColorScheme = useColorScheme();
  const [isDark, setIsDark] = useState(false);

  // Load saved theme preference
  useEffect(() => {
    const loadTheme = async () => {
      try {
        const savedTheme = await AsyncStorage.getItem(THEME_STORAGE_KEY);
        if (savedTheme !== null) {
          setIsDark(savedTheme === 'dark');
        } else {
          setIsDark(systemColorScheme === 'dark');
        }
      } catch (error) {
        console.error('Error loading theme:', error);
        setIsDark(systemColorScheme === 'dark');
      }
    };
    loadTheme();
  }, [systemColorScheme]);

  const toggleTheme = async () => {
    try {
      const newTheme = !isDark;
      setIsDark(newTheme);
      await AsyncStorage.setItem(THEME_STORAGE_KEY, newTheme ? 'dark' : 'light');
    } catch (error) {
      console.error('Error saving theme:', error);
    }
  };

  const lightColors = {
    pirateRed: '#D70000',
    oceanBlue: '#1E40AF',
    treasureGold: '#F59E0B',
    parchment: '#FEF7ED',
    ink: '#1F2937',
    seaFoam: '#6EE7B7',
    background: '#FEF7ED',
    surface: '#FFFFFF',
    primary: '#D70000',
    text: '#1F2937',
    textSecondary: '#6B7280',
    border: '#E5E7EB',
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
  };

  const darkColors = {
    pirateRed: '#EF4444',
    oceanBlue: '#3B82F6',
    treasureGold: '#FBBF24',
    parchment: '#1F2937',
    ink: '#F9FAFB',
    seaFoam: '#34D399',
    background: '#111827',
    surface: '#1F2937',
    primary: '#EF4444',
    text: '#F9FAFB',
    textSecondary: '#D1D5DB',
    border: '#374151',
    success: '#10B981',
    warning: '#FBBF24',
    error: '#F87171',
  };

  const colors = isDark ? darkColors : lightColors;

  return (
    <ThemeContext.Provider
      value={{
        isDark,
        colorScheme: isDark ? 'dark' : 'light',
        toggleTheme,
        colors,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};