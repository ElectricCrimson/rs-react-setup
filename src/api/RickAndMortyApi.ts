export interface CharacterPreview {
  id: number;
  name: string;
  status: string;
  species: string;
  image: string;
}

export interface Character extends CharacterPreview {
  gender: string;
  origin: {
    name: string;
  };
  location: {
    name: string;
  };
}

interface PageInfo {
  count: number;
  pages: number;
  next: string | null;
  prev: string | null;
}

interface CharactersResponse {
  info: PageInfo;
  results: Character[];
}

export interface CharactersPage {
  info: PageInfo;
  characters: Record<string, Character>;
}

export async function GetCharacters(page = 1): Promise<CharactersPage> {
  const currentPageNumber = new URLSearchParams({ page: String(page) });
  const resp = await fetch(`https://rickandmortyapi.com/api/character/?${currentPageNumber}`);
  if (!resp.ok) {
    throw new Error('Service is unavailable. Try again.');
  }

  const data: CharactersResponse = await resp.json();

  const characters = Object.fromEntries(
    data.results.map((character) => [
      String(character.id),
      {
        id: character.id,
        name: character.name,
        status: character.status,
        species: character.species,
        image: character.image,
        gender: character.gender,
        origin: { name: character.origin.name },
        location: { name: character.location.name },
      },
    ]),
  );

  return {
    info: data.info,
    characters,
  };
}
