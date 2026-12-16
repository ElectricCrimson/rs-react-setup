import { useState } from 'react';
import { SearchBar } from '../search/SearchBar/SearchBar';
import { MockCard } from '../../utils/mockData';
import { SavedLocations } from '../saved/SavedLocations/SavedLocations';
import { WeatherCard } from '../weather/WeatherCard/WeatherCard';
import type { SavedLocation, Units } from '../../utils/types';

function handleRefresh() {}

export function Layout() {
  const [locations, setLocations] = useState<SavedLocation[]>([
    { ...MockCard, id: '1' },
    { ...MockCard, id: '2', status: 'error' },
    { ...MockCard, id: '3', status: 'loading' },
  ]);

  const [city, setCity] = useState('');
  const [unit, setUnit] = useState<Units>('metric');

  function handleSearch() {
    const trimmedQuery = city.trim();
    if (!trimmedQuery) return;
    setCity(trimmedQuery);
  }

  function handleRemove(id: string) {
    setLocations((prev) => prev.filter((item) => item.id !== id));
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
