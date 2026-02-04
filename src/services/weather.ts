import axios from 'axios';

export interface TimelineEvent {
  time: string; // ISO string
  temperature: number;
  weatherCode: number;
  isDay: boolean;
  description: string;
}

interface OpenMeteoResponse {
  hourly: {
    time: string[];
    temperature_2m: number[];
    weather_code: number[];
    is_day: number[];
  };
}

// WMO Weather interpretation codes (WW)
// https://open-meteo.com/en/docs
const weatherCodeMap: Record<number, string> = {
  0: 'Clear sky',
  1: 'Mainly clear',
  2: 'Partly cloudy',
  3: 'Overcast',
  45: 'Fog',
  48: 'Depositing rime fog',
  51: 'Light drizzle',
  53: 'Moderate drizzle',
  55: 'Dense drizzle',
  56: 'Light freezing drizzle',
  57: 'Dense freezing drizzle',
  61: 'Slight rain',
  63: 'Moderate rain',
  65: 'Heavy rain',
  66: 'Light freezing rain',
  67: 'Heavy freezing rain',
  71: 'Slight snow fall',
  73: 'Moderate snow fall',
  75: 'Heavy snow fall',
  77: 'Snow grains',
  80: 'Slight rain showers',
  81: 'Moderate rain showers',
  82: 'Violent rain showers',
  85: 'Slight snow showers',
  86: 'Heavy snow showers',
  95: 'Thunderstorm',
  96: 'Thunderstorm with slight hail',
  99: 'Thunderstorm with heavy hail',
};

export const WeatherService = {
  async getWeatherTimeline(lat: number, lng: number): Promise<TimelineEvent[]> {
    try {
      // Fetch 1 day past + 2 days forecast (approx 48-72h window, we'll trim/use what we need)
      // Note: OpenMeteo "past_days" includes today. "forecast_days" includes today.
      // To get roughly -24h to +24h:
      // We can ask for past_days=1 (yesterday + today) and forecast_days=2 (today + tomorrow)
      // Actually, past_days=1 gives yesterday. forecast_days=2 gives today and tomorrow.
      
      const response = await axios.get<OpenMeteoResponse>('https://api.open-meteo.com/v1/forecast', {
        params: {
          latitude: lat,
          longitude: lng,
          hourly: 'temperature_2m,weather_code,is_day',
          past_days: 1,
          forecast_days: 2,
          timezone: 'auto', 
        },
      });

      const { time, temperature_2m, weather_code, is_day } = response.data.hourly;

      const timeline: TimelineEvent[] = time.map((t, index) => ({
        time: t,
        temperature: temperature_2m[index],
        weatherCode: weather_code[index],
        isDay: is_day[index] === 1,
        description: weatherCodeMap[weather_code[index]] || 'Unknown',
      }));

      return timeline;
    } catch (error) {
      console.error('Error fetching weather data:', error);
      throw error;
    }
  },
};
