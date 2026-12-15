import { type SubmitEvent } from 'react';
import { UnitToggle } from '../UnitToggle/UnitToggle';
import { SearchInput } from '../SearchInput/SearchInput';
import { SearchButton } from '../SearchButton/SearchButton';
import type { Units } from '../../../utils/types';
interface SearchBarProps {
  city: string;
  unit: Units;
  onCityChange: (city: string) => void;
  onUnitChange: (unit: Units) => void;
  onSearch: () => void;
}

export function SearchBar(props: SearchBarProps) {
  function handleFormSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    props.onSearch();
  }

  return (
    <form className="form form-search" onSubmit={handleFormSubmit}>
      <UnitToggle unit={props.unit} onUnitChange={props.onUnitChange} />
      <SearchInput city={props.city} onCityChange={props.onCityChange} />
      <SearchButton />
    </form>
  );
}
