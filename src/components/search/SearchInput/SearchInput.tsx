import { useState, type ChangeEvent } from 'react';

export function SearchInput() {
  const [city, setCity] = useState('');

  function handleInputChange(e: ChangeEvent<HTMLInputElement>) {
    setCity(e.target.value);
  }

  return (
    <label aria-label="City Search">
      <input
        className="input"
        id="city-input"
        type="text"
        placeholder="Enter a city..."
        value={city}
        onChange={(e) => handleInputChange(e)}
      />
    </label>
  );
}
