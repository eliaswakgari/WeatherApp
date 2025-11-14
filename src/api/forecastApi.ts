const API_KEY = 'cecb1bdbcbd94f7b56a46270e120267c';
const BASE_URL = 'https://api.openweathermap.org/data/2.5/forecast';

export const getForecastByCity = async (city: string) => {
  try {
    const response = await fetch(`${BASE_URL}?q=${city}&units=metric&appid=${API_KEY}`);
    const data = await response.json();

    if (!response.ok || !data?.list) throw new Error(data?.message ?? 'Forecast not found');
    const dailyData = data.list.filter((item: any) => item.dt_txt.includes('12:00:00'));
    return dailyData;
  } catch (error) {
    throw error;
  }
};
