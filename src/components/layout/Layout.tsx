import { useState, useReducer } from 'react';
import { SearchBar } from '../search/SearchBar/SearchBar';
import { MockCard } from '../../utils/mockData';
import { SavedLocations } from '../saved/SavedLocations/SavedLocations';
import { WeatherCard } from '../weather/WeatherCard/WeatherCard';
import type { SavedLocation, Units } from '../../utils/types';
import { savedLocationsReducer } from '../../state/savedLocations';

const initialLocations: SavedLocation[] = [
  { ...MockCard, id: '1' },
  { ...MockCard, id: '2', status: 'error' },
  { ...MockCard, id: '3', status: 'loading' },
];

export function Layout() {
  const [locations, dispatch] = useReducer(savedLocationsReducer, initialLocations);
  const [city, setCity] = useState('');
  const [unit, setUnit] = useState<Units>('metric');

  function handleSearch() {
    const trimmedQuery = city.trim();
    if (!trimmedQuery) return;
    setCity(trimmedQuery);
  }

  function handleRemove(cardId: string) {
    dispatch({
      type: 'remove',
      id: cardId,
    });
  }

  function handleRefresh(cardId: string) {
    dispatch({
      type: 'refetchStart',
      id: cardId,
    });
  }

  return (
    <>
      <section id="section-search" className="section">
        <SearchBar
          city={city}
          unit={unit}
          onCityChange={setCity}
          onUnitChange={setUnit}
          onSearch={handleSearch}
        />
      </section>
      <section id="section-card" className="section">
        <WeatherCard {...MockCard} />
      </section>
      <section id="section-saved" className="section">
        <SavedLocations locations={locations} onRemove={handleRemove} onRefresh={handleRefresh} />
      </section>
    </>
  );
}
