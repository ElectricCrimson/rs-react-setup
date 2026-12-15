import type { SavedLocation } from '../../../utils/types';
import { WeatherCard } from '../../weather/WeatherCard/WeatherCard';

type FavoriteLocationProps = {
  locations: SavedLocation[];
};

export function SavedLocations({ locations }: FavoriteLocationProps) {
  return (
    <>
      <h2 className="heading heading-secondary">Saved</h2>
      <div className="wrapper wrapper-saved">
        {locations.length > 0
          ? locations.map((location, i) => (
              <WeatherCard key={`${location.id}-${i}`} {...location} />
            ))
          : null}
      </div>
    </>
  );
}
