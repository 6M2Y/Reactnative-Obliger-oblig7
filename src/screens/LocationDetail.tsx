//henter data fra locationscreen
//param = locationdata eller location

import React from 'react';
import { View, Text, ScrollView, Image, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute } from '@react-navigation/native';
import { locationImages } from '../utility/LocationImageMapper';
import Footer from '../components/Footer';

const LocationDetail: React.FC = () => {
  const route = useRoute();
  const { location }: any = route.params;

  return (
    <SafeAreaView>
      <ScrollView>
        <Image
          source={locationImages[location.img]}
          style={{ width: '100%', height: 200 }}
        />
        <Text style={style.locName}>{location.locationName}</Text>

        <View style={{ paddingHorizontal: 15 }}>
          <Text style={{ fontSize: 20, fontWeight: '600', marginBottom: 10 }}>
            Location Name: {location.location}:
          </Text>
          <Text style={{ fontSize: 20, fontWeight: '600', marginBottom: 10 }}>
            Available services:
          </Text>

          {location.serviceProvided.map((service: any, index: number) => (
            <View key={index} style={style.locCard}>
              <Text
                style={{ fontSize: 16, fontWeight: '500', fontStyle: 'italic' }}
              >
                {service.name}
              </Text>
              <Text style={{ color: '#555' }}>
                {service.season} | {service.priceTier.toUpperCase()}
              </Text>
              {service.price && (
                <Text style={{ color: '#333', fontWeight: '600' }}>
                  Price: {service.price} NOK
                </Text>
              )}
            </View>
          ))}
        </View>
        <Footer />
      </ScrollView>
    </SafeAreaView>
  );
};

const style = StyleSheet.create({
  locCard: {
    backgroundColor: '#f9f9f9',
    padding: 10,
    borderRadius: 8,
    marginVertical: 5,
  },
  locName: {
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    marginVertical: 3,
  },
});

export default LocationDetail;
