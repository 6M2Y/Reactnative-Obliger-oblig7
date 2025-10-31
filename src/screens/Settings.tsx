import React from 'react';
import { View, Text, Switch } from 'react-native';
import Footer from '../components/Footer';
import { SafeAreaView } from 'react-native-safe-area-context';
import Styles from '../utility/Styles';
import ButtonComponent from '../components/ButtonComponent';
import { usePageSettings } from '../utility/SettingProvider';

const Settings: React.FC = () => {
  const { darkMode, setDarkMode, language, setLanguage, saveSettings } =
    usePageSettings();
  return (
    <SafeAreaView
      style={[Styles.settingsContainer, darkMode && Styles.darkContainer]}
    >
      <Text style={[Styles.title, darkMode && Styles.darkText]}>Settings</Text>
      <View style={Styles.row}>
        <Text style={[Styles.subtitle, darkMode && Styles.darkText]}>
          Language: {language === 'en' ? 'English' : 'Norwegian'}
        </Text>
        <Switch
          value={language === 'en'}
          onValueChange={value => setLanguage(value ? 'en' : 'no')}
        />
      </View>
      {/* theme toggle */}
      <View style={Styles.row}>
        <Text style={[Styles.subtitle, darkMode && Styles.darkText]}>
          Theme :{darkMode ? 'Dark' : 'Light'}
        </Text>
        <Switch value={darkMode} onValueChange={setDarkMode} />
      </View>
      <ButtonComponent title="Save Settings" action={saveSettings} color="" />
      <Footer />
    </SafeAreaView>
  );
};

export default Settings;
