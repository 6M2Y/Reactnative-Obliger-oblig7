import {
  View,
  TextInput,
  ScrollView,
  Text,
  ActivityIndicator,
  TouchableOpacity,
  Image,
} from 'react-native';
import React, { useEffect, useState } from 'react';

import { SafeAreaView } from 'react-native-safe-area-context';
import Styles from '../utility/Styles'; //styles
import Footer from '../components/Footer';
import { locationImages } from '../utility/LocationImageMapper';

const LocationScreen: React.FC = ({ navigation }: any) => {
  const [locCard, setLocationCard] = useState([]); //usestate for the customized display
  const [loading, setLoading] = useState(false);
  const [searchText, setSearchText] = useState('');

  useEffect(() => {
    fetch('http://10.0.2.2:3000/locations')
      .then(res => res.json())
      .then(data => {
        setLocationCard(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching data: ', err);
        setLoading(false);
      });
  }, []);

  const handlerLocationSearch = (text: string) => {
    setSearchText(text);
  };

  const filteredLocations = locCard.filter((loc: any) =>
    loc.location.toLocaleLowerCase().includes(searchText.toLocaleLowerCase()),
  );

  if (loading) {
    return (
      <SafeAreaView
        style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
      >
        <ActivityIndicator size="large" color="#007bff" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ marginHorizontal: 10 }}>
      <ScrollView>
        <View>
          <Text style={{ textAlign: 'center', fontSize: 18 }}>
            Her kan du søk om våre fine lokaler i hele Norge
          </Text>
        </View>
        <View style={Styles.locationContainer}>
          <TextInput
            style={Styles.textInputStyle}
            placeholder="Type here to search"
            onChangeText={handlerLocationSearch}
            value={searchText}
          />
        </View>

        <View>
          {/* {locCard.map((loc, index) => {
            return <LocationCard {...loc} />;
          })} */}
          {filteredLocations.map((loc: any) => (
            <TouchableOpacity
              key={loc.id}
              onPress={
                () => navigation.navigate('LocationDetail', { location: loc }) //sender loc data som param
              }
              style={{
                backgroundColor: '#fff',
                borderRadius: 10,
                marginVertical: 10,
                overflow: 'hidden',
                elevation: 3,
              }}
            >
              <Image
                source={locationImages[loc.img]}
                style={{ width: '100%', height: 180 }}
              />
              <Text
                style={{
                  fontSize: 20,
                  fontWeight: '600',
                  textAlign: 'center',
                  padding: 10,
                }}
              >
                {loc.location}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        <Footer />
      </ScrollView>
    </SafeAreaView>
  );
};

export default LocationScreen;
