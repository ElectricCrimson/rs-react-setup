import type { SavedLocation } from './types';

export const MockCard: SavedLocation = {
  id: 'mock',
  name: 'Prague',
  latitude: 50.09,
  longitude: 14.42,
  units: 'metric',
  weather: { tempC: 20, code: 35, fetchedAt: 1 },
  status: 'success',
};
