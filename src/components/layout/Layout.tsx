import { SearchBar } from '../search/SearchBar/SearchBar';
import { MockCard } from '../../utils/mockData';
import { SavedLocations } from '../saved/SavedLocation/SavedLocation';
import { WeatherCard } from '../weather/WeatherCard/WeatherCard';

export function Layout() {
  const mockArray = [MockCard, MockCard];

  return (
    <>
      <section id="section-search" className="section">
        <SearchBar />
      </section>
      <section id="section-card" className="section">
        <WeatherCard {...MockCard} />
      </section>
      <section id="section-saved" className="section">
        <SavedLocations locations={mockArray} />
      </section>
    </>
  );
}
