import { useState, type ChangeEvent } from 'react';

const UNITS = ['metric', 'imperial'] as const;

export function UnitToggle() {
  const [unit, setUnit] = useState('metric');

  function handleUnitChange(e: ChangeEvent<HTMLSelectElement>) {
    setUnit(e.target.value);
  }

  return (
    <div className="wrapper select-wrapper">
      <select
        className="select"
        value={unit}
        id="unit-select"
        name="units"
        onChange={handleUnitChange}
      >
        {UNITS.map((item, i) => (
          <option key={i} value={item}>
            {item}
          </option>
        ))}
      </select>
    </div>
  );
}
