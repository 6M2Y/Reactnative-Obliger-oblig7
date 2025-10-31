import { ImageSourcePropType } from 'react-native';

// extract types
export interface PropsBtn {
  title: string;
  action: () => void | Promise<void>;
  color: string;
}

export interface CardProp {
  // image, text, etc. can be added here as needed
  //add image
  title?: string;
  description?: string;
  image?: ImageSourcePropType;
  icon?: string;
}

export interface Location {
  id: number;
  locationName: string;
  img: ImageSourcePropType;
  text: string;
  action: () => void;
}

export type RootStackParamList = {
  LocationScreen: undefined;
  LocationDetail: { location: any };
};

export type SettingContextType = {
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
  setLanguage: (lang: 'en' | 'no') => void;
  saveSettings: () => void;
  language: 'en' | 'no';
};
