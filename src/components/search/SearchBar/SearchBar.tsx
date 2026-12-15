import { UnitToggle } from '../UnitToggle/UnitToggle';
import { SearchInput } from '../SearchInput/SearchInput';
import { SearchButton } from '../SearchButton/SearchButton';

export function SearchBar() {
  return (
    <div className="wrapper wrapper-search">
      <UnitToggle />
      <SearchInput />
      <SearchButton />
    </div>
  );
}
