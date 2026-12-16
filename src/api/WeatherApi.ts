import type { WeatherData } from '../utils/types';

export interface CurrentLocation {
  name: string;
  latitude: number;
  longitude: number;
}

export interface CurrentWeather extends CurrentLocation {
  weather: WeatherData;
}

interface GeocodingResponse {
  results?: Array<{
    name: string;
    latitude: number;
    longitude: number;
    country?: string;
  }>;
}

interface ForecastResponse {
  current?: {
    temperature_2m?: number;
    weather_code?: number;
  };
}

async function getCurrentLocation(
  location: string,
  signal?: AbortSignal,
): Promise<CurrentLocation> {
  const trimmed = location.trim();

  const params = new URLSearchParams({
    name: trimmed,
    count: '1',
    format: 'json',
  });

  const resp = await fetch(`https://geocoding-api.open-meteo.com/v1/search?${params}`, { signal });

  if (!resp.ok) {
    throw new Error('Weather service is unavailable. Try again.');
  }

  const data: GeocodingResponse = await resp.json();
  const first = data.results?.[0];

  if (!first) {
    throw new Error(`City "${trimmed}" not found.`);
  }

  const label =
    first.country && first.country !== first.name ? `${first.name}, ${first.country}` : first.name;

  return {
    name: label,
    latitude: first.latitude,
    longitude: first.longitude,
  };
}

export async function getCurrentWeather(
  location: string,
  signal?: AbortSignal,
): Promise<CurrentWeather> {
  const { name, latitude, longitude } = await getCurrentLocation(location, signal);

  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: 'temperature_2m,weather_code',
  });

  const resp = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`, { signal });

  if (!resp.ok) {
    throw new Error('Weather service is unavailable. Try again.');
  }

  const data: ForecastResponse = await resp.json();
  const current = data.current;

  if (typeof current?.temperature_2m !== 'number' || typeof current.weather_code !== 'number') {
    throw new TypeError('No weather data for this location.');
  }

  return {
    name,
    latitude,
    longitude,
    weather: {
      tempC: current.temperature_2m,
      code: current.weather_code,
      fetchedAt: Date.now(),
    },
  };
}
