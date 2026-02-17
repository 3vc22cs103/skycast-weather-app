import axios from 'axios';

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = 'http://api.weatherstack.com';

const apiClient = axios.create({
  baseURL: BASE_URL,
});

const MOCK_DATA = {
  isDemo: true,
  location: {
    name: 'Bengaluru',
    region: 'Karnataka',
    country: 'India'
  },
  current: {
    temp_c: 28,
    condition: {
      text: 'Clear Sky (Demo Mode)',
      icon: 'http://cdn.weatherstack.com/static/img/icons/wnw_poly_icons/clear_sky_day.png'
    },
    wind_kph: 12,
    humidity: 40,
    uv: 8,
    feelslike_c: 30,
    pressure: 1012,
    visibility: 10
  },
  forecast: { forecastday: [] }
};

const normalizeData = (data) => {
  if (!data || data.error) return null;

  return {
    isDemo: false,
    location: {

      name: data.location.name,
      country: data.location.country,
      region: data.location.region
    },
    current: {
      temp_c: data.current.temperature,
      condition: {
        text: data.current.weather_descriptions[0],
        icon: data.current.weather_icons[0]
      },
      wind_kph: data.current.wind_speed,
      humidity: data.current.humidity,
      uv: data.current.uv_index,
      feelslike_c: data.current.feelslike,
      pressure: data.current.pressure,
      visibility: data.current.visibility
    },
    forecast: data.forecast ? data.forecast : { forecastday: [] }
  };
};

export const getWeather = async (query) => {
  try {
    const response = await apiClient.get('/current', {
      params: {
        access_key: API_KEY,
        query: query,
      },
      timeout: 5000,
    });

    // Weatherstack often returns error info in a 200 response
    if (response.data.error) {
      console.warn('Weatherstack API Error (Falling back to mock):', response.data.error.info);
      return MOCK_DATA;
    }

    return normalizeData(response.data);
  } catch (error) {
    console.warn('Network or Rate Limit Error (Falling back to mock):', error.message);
    return MOCK_DATA;
  }
};

export const getHistory = async (query, date) => {
  try {
    const response = await apiClient.get('/historical', {
      params: {
        access_key: API_KEY,
        query: query,
        historical_date: date
      },
    });

    if (response.data.error) {
      throw new Error(response.data.error.info);
    }

    return response.data;
  } catch (error) {
    console.error('Error fetching history:', error);
    throw error;
  }
};

export const searchCities = async (query) => {
  return [];
};

export const getAstronomy = async (query, date) => {
  return null;
};
