import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Alert,
  useColorScheme,
  Switch,
  ScrollView,
} from 'react-native';
import * as Location from 'expo-location';
import { LinearGradient } from 'expo-linear-gradient';
import AnimatedBackground from '../components/AnimatedBackground';
import SearchBar from '../components/SearchBar';
import WeatherCard from '../components/WeatherCard';
import ForecastList from '../components/ForecastList';
import { getWeatherByCity } from '../api/weatherApi';
import { getForecastByCity } from '../api/forecastApi';
import { WeatherData } from '../types/weatherTypes';
import colors from '../constants/colors';

export default function HomeScreen() {
  const systemColorScheme = useColorScheme();
  const [darkMode, setDarkMode] = useState(systemColorScheme === 'dark');

  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  // Animated gradient colors based on weather
  const weatherGradients: { [key: string]: string[] } = {
    Clear: ['#fbd3e9', '#bb377d'],
    Clouds: ['#d7d2cc', '#304352'],
    Rain: ['#4ca1af', '#2c3e50'],
    Drizzle: ['#89f7fe', '#66a6ff'],
    Snow: ['#e0eafc', '#cfdef3'],
    Thunderstorm: ['#141e30', '#243b55'],
    Mist: ['#d7d2cc', '#304352'],
    Default: ['#fbd3e9', '#bb377d'],
  };

  const getGradientColors = () => {
    const weatherMain = weather?.weather[0]?.main ?? 'Default';
    return weatherGradients[weatherMain] ?? weatherGradients.Default;
  };

  useEffect(() => {
    getLocationWeather();
  }, []);

  const getLocationWeather = async () => {
    try {
      setLoading(true);
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission denied', 'Enable location permission to use auto-detect.');
        setLoading(false);
        return;
      }

      const location = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = location.coords;

      const weatherRes = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=metric&appid=cecb1bdbcbd94f7b56a46270e120267c`
      );
      const weatherData = await weatherRes.json();
      if (weatherData?.cod !== 200 && weatherData?.cod !== '200') {
        throw new Error(weatherData?.message ?? 'Error fetching weather');
      }
      setWeather(weatherData);

      const forecastRes = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?lat=${latitude}&lon=${longitude}&units=metric&appid=cecb1bdbcbd94f7b56a46270e120267c`
      );
      const forecastData = await forecastRes.json();
      if (!forecastData?.list) throw new Error('Forecast not found');

      const filteredForecast = forecastData.list.filter((item: any) =>
        item.dt_txt.includes('12:00:00')
      );
      setForecast(filteredForecast);
    } catch (error: any) {
      Alert.alert('Error', error.message ?? 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (city: string) => {
    if (!city) return;
    setLoading(true);
    try {
      const weatherData = await getWeatherByCity(city);
      const forecastData = await getForecastByCity(city);
      setWeather(weatherData);
      setForecast(forecastData);
    } catch (error: any) {
      Alert.alert('Error', error.message ?? 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      {/* Animated Gradient Background */}
      <AnimatedBackground colors={getGradientColors()} />

      <ScrollView contentContainerStyle={{ flexGrow: 1, paddingTop: 50, paddingHorizontal: 16 }}>
        {/* Header */}
        <LinearGradient
          colors={darkMode ? ['#000000aa', '#222222aa'] : ['#ffffffaa', '#e6f2ffaa']}
          style={styles.header}
        >
          <Text style={[styles.title, { color: darkMode ? '#fff' : colors.text }]}>
            WeatherApp
          </Text>
          <View style={styles.switchContainer}>
            <Text style={{ color: darkMode ? '#fff' : colors.text, marginRight: 8 }}>
              Dark Mode
            </Text>
            <Switch value={darkMode} onValueChange={val => setDarkMode(val)} />
          </View>
        </LinearGradient>

        {/* Search Bar */}
        <SearchBar onSearch={handleSearch} darkMode={darkMode} />

        {/* Loader */}
        {loading && (
          <ActivityIndicator
            size="large"
            color={colors.primary}
            style={{ marginTop: 20 }}
          />
        )}

        {/* Weather Card */}
        {!loading && weather && (
          <View style={{ marginBottom: 20 }}>
            <WeatherCard data={weather} darkMode={darkMode} />
          </View>
        )}

        {/* Forecast */}
        {!loading && forecast.length > 0 && (
          <ForecastList data={forecast} darkMode={darkMode} />
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    alignItems: 'center',
    shadowColor: '#93a2a7ff',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 10,
    elevation: 8,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
