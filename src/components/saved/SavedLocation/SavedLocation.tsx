import type { SavedLocation } from '../../../utils/types';
import { SavedCard } from '../SavedCard/SavedCard';

type SavedLocationsProps = {
  locations: SavedLocation[];
  onRemove: (id: string) => void;
};

export function SavedLocations({ locations, onRemove }: SavedLocationsProps) {
  return (
    <>
      <h2 className="heading heading-secondary">Saved</h2>
      <div className="wrapper wrapper-saved">
        {locations.length > 0
          ? locations.map((location) => (
              <SavedCard key={location.id} {...location} onRemove={() => onRemove(location.id)} />
            ))
          : null}
      </div>
    </>
  );
}
