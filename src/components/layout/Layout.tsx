import { useState, useReducer, useEffect } from 'react';
import { SearchBar } from '../search/SearchBar/SearchBar';
import { MockCard } from '../../utils/mockData';
import { SavedLocations } from '../saved/SavedLocations/SavedLocations';
import { WeatherCard } from '../weather/WeatherCard/WeatherCard';
import type { ResultData, SavedLocation, Status, Units } from '../../utils/types';
import { savedLocationsReducer } from '../../state/savedLocations';
import { getCurrentWeather } from '../../api/WeatherApi';

const initialLocations: SavedLocation[] = [
  { ...MockCard, id: '1' },
  { ...MockCard, id: '2', status: 'error' },
  { ...MockCard, id: '3', status: 'loading' },
];

interface SearchRequest {
  query: string;
  units: Units;
  requestId: number;
}

export function Layout() {
  const [locations, dispatch] = useReducer(savedLocationsReducer, initialLocations);
  const [city, setCity] = useState('');
  const [searchRequest, setSearchRequest] = useState<SearchRequest | null>(null);
  const [unit, setUnit] = useState<Units>('metric');
  const [currentWeather, setCurrentWeather] = useState<ResultData | null>(null);
  const [searchStatus, setSearchStatus] = useState<Status>('idle');
  const [searchError, setSearchError] = useState<string | null>(null);

  function handleSearch() {
    const trimmedQuery = city.trim();
    if (!trimmedQuery) return;
    setCity(trimmedQuery);
    setSearchRequest((prev) => ({
      query: trimmedQuery,
      units: unit,
      requestId: (prev?.requestId ?? 0) + 1,
    }));
  }

  useEffect(() => {
    if (!searchRequest) return;

    const { query, units } = searchRequest;
    const controller = new AbortController();

    async function loadWeather() {
      setSearchStatus('loading');
      setSearchError(null);

      try {
        const data = await getCurrentWeather(query, controller.signal);
        if (controller.signal.aborted) return;

        setCurrentWeather({ ...data, units });
        setSearchStatus('success');
      } catch (err) {
        if (controller.signal.aborted) return;

        const message =
          err instanceof Error ? err.message : 'Weather service is unavailable. Try again.';
        setCurrentWeather(null);
        setSearchError(message);
        setSearchStatus('error');
      }
    }

    void loadWeather();

    return () => {
      controller.abort();
    };
  }, [searchRequest]);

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
        {searchStatus === 'loading' && <p className="text text-status">Loading...</p>}
        {searchStatus === 'error' && (
          <p className="text text-status">{searchError ?? 'Could not load weather'}</p>
        )}
        {searchStatus === 'success' && currentWeather && <WeatherCard {...currentWeather} />}
      </section>
      <section id="section-saved" className="section">
        <SavedLocations locations={locations} onRemove={handleRemove} onRefresh={handleRefresh} />
      </section>
    </>
  );
}
