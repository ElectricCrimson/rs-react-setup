import type { SavedLocation, ResultData } from '../utils/types';

type CardAction =
  | { type: 'add'; card: ResultData }
  | { type: 'remove'; id: string }
  | { type: 'refetchStart'; id: string }
  | { type: 'refetchSuccess'; id: string; weather: SavedLocation['weather'] }
  | { type: 'refetchError'; id: string; error: string };

export function makeId(latitude: number, longitude: number): string {
  return `${latitude.toFixed(4)}|${longitude.toFixed(4)}`;
}

export function savedLocationsReducer(
  locations: SavedLocation[],
  action: CardAction,
): SavedLocation[] {
  switch (action.type) {
    case 'add': {
      const id = makeId(action.card.latitude, action.card.longitude);
      const existCard = locations.some((item) => item.id === id);
      if (!existCard)
        return [
          ...locations,
          {
            id,
            name: action.card.name,
            latitude: action.card.latitude,
            longitude: action.card.longitude,
            units: action.card.units,
            weather: action.card.weather,
            status: 'success',
          },
        ];

      return locations.map((item) =>
        item.id === id
          ? {
              ...item,
              units: action.card.units,
              weather: action.card.weather,
              status: 'success',
              error: undefined,
            }
          : item,
      );
    }
    case 'remove': {
      return locations.filter((item) => item.id !== action.id);
    }
    case 'refetchStart': {
      return locations.map((item) =>
        item.id === action.id ? { ...item, status: 'loading', error: undefined } : item,
      );
    }
    case 'refetchSuccess': {
      return locations.map((item) =>
        item.id === action.id
          ? { ...item, weather: action.weather, status: 'success', error: undefined }
          : item,
      );
    }
    case 'refetchError': {
      return locations.map((item) =>
        item.id === action.id ? { ...item, status: 'error', error: action.error } : item,
      );
    }
  }

  const never: never = action;
  return never;
}
