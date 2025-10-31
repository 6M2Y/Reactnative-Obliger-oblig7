import { View, Text } from 'react-native';
import styles from '../utility/Styles';
import { usePageSettings } from '../utility/SettingProvider';

export default function Footer() {
  const { ...darkMode } = usePageSettings();
  return (
    <View style={darkMode.darkMode ? styles.footer_dark : styles.footer}>
      <Text
        style={[
          darkMode.darkMode
            ? [styles.footerHeaderText, { color: '#fff' }]
            : [styles.footerHeaderText, { color: '#070707ff' }],
        ]}
      >
        Åpningstider
      </Text>

      <Text
        style={[
          darkMode.darkMode
            ? [styles.footerText, { color: '#fff' }]
            : [styles.footerText, { color: '#1b1b1bff' }],
        ]}
      >
        Man-tors: 16.00-00.00
      </Text>
      <Text
        style={[
          darkMode.darkMode
            ? [styles.footerText, { color: '#fff' }]
            : [styles.footerText, { color: '#1b1b1bff' }],
        ]}
      >
        Fre-lør: 16.00-01.00
      </Text>
      <Text
        style={[
          darkMode.darkMode
            ? [styles.footerText, { color: '#fff' }]
            : [styles.footerText, { color: '#1b1b1bff' }],
        ]}
      >
        Søndag: STENGT
      </Text>
    </View>
  );
}
