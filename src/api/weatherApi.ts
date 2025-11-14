const API_KEY = 'cecb1bdbcbd94f7b56a46270e120267c';
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

export const getWeatherByCity = async (city: string) => {
  try {
    const response = await fetch(`${BASE_URL}?q=${city}&units=metric&appid=${API_KEY}`);
    const data = await response.json();

    if (!response.ok) throw new Error(data?.message ?? 'City not found');
    return data;
  } catch (error) {
    throw error;
  }
};
