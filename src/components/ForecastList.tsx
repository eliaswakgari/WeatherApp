import React from 'react';
import { View, Text, Image, FlatList, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

type Props = {
  data: any[];
  darkMode?: boolean;
};

export default function ForecastList({ data, darkMode = false }: Props) {
  return (
    <View style={{ marginBottom: 30 }}>
      <Text style={[styles.title, { color: darkMode ? '#fff' : '#333' }]}>
        5-Day Forecast
      </Text>
      <FlatList
        data={data}
        keyExtractor={(item, index) => index.toString()}
        horizontal
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => {
          const date = new Date(item.dt_txt).toLocaleDateString();
          const icon = item.weather[0].icon;
          const temp = Math.round(item.main.temp);

          return (
            <LinearGradient
              colors={darkMode ? ['#333', '#000'] : ['#ffffff', '#e6f2ff']}
              style={styles.card}
            >
              <Text style={[styles.date, { color: darkMode ? '#fff' : '#333' }]}>{date}</Text>
              <Image
                source={{ uri: `https://openweathermap.org/img/wn/${icon}@2x.png` }}
                style={styles.icon}
              />
              <Text style={[styles.temp, { color: darkMode ? '#fff' : '#007AFF' }]}>
                {temp}°C
              </Text>
              <Text style={[styles.desc, { color: darkMode ? '#ccc' : '#333' }]}>
                {item.weather[0].description}
              </Text>
            </LinearGradient>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  card: {
    width: 120,
    padding: 15,
    borderRadius: 20,
    marginRight: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 4,
  },
  date: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 5,
  },
  icon: {
    width: 60,
    height: 60,
    marginBottom: 5,
  },
  temp: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 3,
  },
  desc: {
    fontSize: 14,
    textTransform: 'capitalize',
    textAlign: 'center',
  },
});
