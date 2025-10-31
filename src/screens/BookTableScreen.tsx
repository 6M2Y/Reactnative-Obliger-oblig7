import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Alert,
} from 'react-native';
import Footer from '../components/Footer';
import { usePageSettings } from '../utility/SettingProvider';
import { darkTheme, lightTheme } from '../utility/Theme';

const BookTableForm: React.FC = () => {
  const { darkMode, language } = usePageSettings();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [guests, setGuests] = useState<number>(1);

  //theme
  const themStyles = darkMode ? darkTheme : lightTheme;

  // tables needed (1 table per 3 guests)
  const tablesNeeded = Math.ceil(guests / 3);

  const handleBooking = () => {
    if (!name.trim() || !email.trim()) {
      Alert.alert('Please fill in all fields');
      return;
    }
    Alert.alert(
      'Booking Confirmed',
      `Name: ${name}\nEmail: ${email}\nGuests: ${guests}\nTables needed: ${tablesNeeded}`,
    );
  };

  const t = (key: string) => {
    const translations: Record<string, { en: string; no: string }> = {
      title: { en: 'Book a Table', no: 'Bestill et bord' },
      name: { en: 'Enter your name', no: 'Skriv inn navnet ditt' },
      email: { en: 'Email', no: 'E-post' },
      confirm: { en: 'Confirm Booking', no: 'Bekreft bestilling' },
      guests: { en: 'Number of Guests', no: 'Antall gjester' },
      tables: { en: 'Tables needed', no: 'Antall bord' },
    };
    return translations[key][language];
  };

  return (
    <>
      <View style={styles(themStyles).container}>
        <Text style={styles(themStyles).header}>{t('title')}</Text>

        <TextInput
          style={styles(themStyles).input}
          placeholder={t('name')}
          value={name}
          onChangeText={setName}
        />

        <TextInput
          style={styles(themStyles).input}
          placeholder={t('email')}
          value={email}
          keyboardType="email-address"
          onChangeText={setEmail}
        />

        <View style={styles(themStyles).guestContainer}>
          <Text style={styles(themStyles).label}>{t('guests')}:</Text>
          <View style={styles(themStyles).counter}>
            <Pressable
              style={styles(themStyles).counterBtn}
              onPress={() => setGuests(prev => Math.max(prev - 1, 1))}
            >
              <Text style={styles(themStyles).counterText}>-</Text>
            </Pressable>

            <Text style={styles(themStyles).guestCount}>{guests}</Text>

            <Pressable
              style={styles(themStyles).counterBtn}
              onPress={() => setGuests(prev => prev + 1)}
            >
              <Text style={styles(themStyles).counterText}>+</Text>
            </Pressable>
          </View>
          <Text style={styles(themStyles).tablesInfo}>
            {t('tables')}: {tablesNeeded}
          </Text>
        </View>

        <Pressable style={styles(themStyles).bookBtn} onPress={handleBooking}>
          <Text style={styles(themStyles).bookText}>{t('confirm')}</Text>
        </Pressable>
      </View>
      <Footer />
    </>
  );
};

export default BookTableForm;

const styles = (theme: typeof lightTheme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      padding: 20,
      justifyContent: 'center',
      backgroundColor: theme.background,
    },
    header: {
      fontSize: 22,
      fontWeight: '700',
      textAlign: 'center',
      marginBottom: 24,
      color: theme.text,
    },
    input: {
      borderWidth: 1,
      borderColor: '#ccc',
      borderRadius: 10,
      padding: 12,
      marginBottom: 16,
      backgroundColor: theme.inputBackground,
      color: theme.text,
    },
    guestContainer: {
      alignItems: 'center',
      marginBottom: 30,
    },
    label: {
      fontSize: 18,
      marginBottom: 8,
      color: theme.text,
    },
    counter: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    counterBtn: {
      padding: 10,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: theme.inputBorder,
    },
    counterText: {
      color: theme.text,
      fontSize: 18,
      fontWeight: '600',
    },
    guestCount: {
      fontSize: 20,
      marginHorizontal: 20,
      color: theme.text,
    },
    tablesInfo: {
      marginTop: 8,
      fontSize: 16,
      color: theme.text,
    },
    bookBtn: {
      backgroundColor: theme.buttonBackground,
      paddingVertical: 14,
      borderRadius: 10,
      borderColor: theme.buttonText,
    },
    bookText: {
      color: theme.buttonText,
      fontSize: 18,
      textAlign: 'center',
      fontWeight: '700',
    },
  });
