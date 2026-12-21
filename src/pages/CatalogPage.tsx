import { useEffect, useState } from 'react';
import { Search } from '../components/search/Search';
import { CardPreview } from '../components/card/Card';
import { GetCharacters, type CharactersPage } from '../api/RickAndMortyApi';

export function CatalogPage() {
  const [name, setName] = useState('');
  const [pageData, setPageData] = useState<CharactersPage | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    async function loadCharacters() {
      setIsLoading(true);
      setError(null);

      try {
        const data = await GetCharacters(1);
        if (ignore) return;
        setPageData(data);
        setIsLoading(false);
      } catch (err) {
        if (ignore) return;
        setError(err instanceof Error ? err.message : 'Failed to load characters.');
        setIsLoading(false);
      }
    }

    loadCharacters();

    return () => {
      ignore = true;
    };
  }, []);

  function handleSearch() {
    const trimmedName = name.trim();
    if (!trimmedName) return;
    setName(trimmedName);
  }

  const cardList = pageData ? Object.values(pageData.characters) : [];

  return (
    <section className="section" id="section-catalog">
      <Search name={name} onNameChange={setName} onSubmit={handleSearch} />
      {isLoading && <p className="text">Loading...</p>}
      {error && <p className="text">{error}</p>}
      {!isLoading && !error && (
        <div className="wrapper-catalog">
          <div className="arrow">Back</div>
          <ul className="cards-list">
            {cardList.map((card) => (
              <li className="list-item" key={card.id}>
                <CardPreview {...card} />
              </li>
            ))}
          </ul>
          <div className="arrow">Forward</div>
        </div>
      )}
    </section>
  );
}
