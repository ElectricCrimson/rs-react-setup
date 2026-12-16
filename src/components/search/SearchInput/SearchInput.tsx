import { type ChangeEvent } from 'react';
interface SearchInputProps {
  city: string;
  onCityChange: (city: string) => void;
}

export function SearchInput(props: SearchInputProps) {
  function handleInputChange(e: ChangeEvent<HTMLInputElement>) {
    props.onCityChange(e.target.value);
  }

  return (
    <label aria-label="City Search">
      <input
        className="input"
        id="city-input"
        type="text"
        placeholder="Enter a city..."
        value={props.city}
        onChange={handleInputChange}
      />
    </label>
  );
}
