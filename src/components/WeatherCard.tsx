import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { WeatherData } from '../types/weatherTypes';
import { LinearGradient } from 'expo-linear-gradient';
import colors from '../constants/colors';

type Props = {
  data: WeatherData;
  darkMode?: boolean;
};

export default function WeatherCard({ data, darkMode = false }: Props) {
  const icon = data.weather[0]?.icon;
  const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;

  return (
    <LinearGradient
      colors={darkMode ? ['#333', '#000'] : ['#ffffff', '#e6f2ff']}
      style={styles.card}
    >
      <Text style={[styles.city, { color: darkMode ? '#fff' : colors.text }]}>
        {data.name}
      </Text>
      <Image source={{ uri: iconUrl }} style={styles.icon} />
      <Text style={[styles.temp, { color: darkMode ? '#fff' : colors.primary }]}>
        {Math.round(data.main.temp)}°C
      </Text>
      <Text style={[styles.desc, { color: darkMode ? '#ccc' : colors.text }]}>
        {data.weather[0].description}
      </Text>
      <Text style={[styles.humidity, { color: darkMode ? '#ccc' : '#555' }]}>
        Humidity: {data.main.humidity}%
      </Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 10,
    elevation: 5,
  },
  city: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  icon: {
    width: 100,
    height: 100,
    marginBottom: 10,
  },
  temp: {
    fontSize: 36,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  desc: {
    fontSize: 18,
    textTransform: 'capitalize',
    marginBottom: 5,
  },
  humidity: {
    fontSize: 16,
  },
});
