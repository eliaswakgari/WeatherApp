import React, { useState } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Text,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import colors from '../constants/colors';

type Props = {
  onSearch: (city: string) => void;
  darkMode?: boolean;
};

export default function SearchBar({ onSearch, darkMode = false }: Props) {
  const [city, setCity] = useState('');

  return (
    <View style={styles.container}>
      <TextInput
        value={city}
        onChangeText={setCity}
        placeholder="Enter city..."
        placeholderTextColor={darkMode ? '#ccc' : '#666'}
        style={[
          styles.input,
          { backgroundColor: darkMode ? '#333' : '#fff', color: darkMode ? '#fff' : '#333' },
        ]}
      />
      <TouchableOpacity onPress={() => onSearch(city)}>
        <LinearGradient
          colors={darkMode ? ['#555', '#000'] : ['#4da6ff', '#007AFF']}
          style={styles.button}
        >
          <Text style={styles.buttonText}>Search</Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginBottom: 20,
    alignItems: 'center',
  },
  input: {
    flex: 1,
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 12,
    marginRight: 10,
    fontSize: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 3,
  },
  button: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
