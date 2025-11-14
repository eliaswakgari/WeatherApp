export type WeatherData = {
  weather: { id: number; main: string; description: string; icon: string }[];
  main: { temp: number; humidity: number };
  name: string;
};
