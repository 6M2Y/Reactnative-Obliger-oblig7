import React, { createContext, useContext, useEffect, useState } from 'react';
import { SettingContextType } from './Types';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from 'react-native';

const SettingContext = createContext<SettingContextType | null>(null); // Define context type

export const SettingProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState<'en' | 'no'>('en');
  // Sample static data — you can fetch or import from JSON later

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const userPreference = await AsyncStorage.getItem('userSettings');
        if (userPreference) {
          const settings = JSON.parse(userPreference);
          setDarkMode(settings.darkMode);
          setLanguage(settings.language);
        }
      } catch (error) {
        console.error('Error loading settings:', error);
      }
    };

    loadSettings();
  }, []);

  const saveSettings = async () => {
    try {
      AsyncStorage.setItem(
        'userSettings',
        JSON.stringify({ darkMode, language }),
      );
      Alert.alert(
        'Settings saved',
        `Theme: ${darkMode}, Language: ${language}`,
      );
    } catch (error) {
      console.error('Error saving settings:', error);
    }
  };

  return (
    <SettingContext.Provider
      value={{ language, darkMode, setLanguage, setDarkMode, saveSettings }}
    >
      {children}
    </SettingContext.Provider>
  );
};

export const usePageSettings = () => {
  const context = useContext(SettingContext);

  if (!context) {
    throw new Error('usePageSettings must be used within a SettingProvider');
  }
  return context;
};
