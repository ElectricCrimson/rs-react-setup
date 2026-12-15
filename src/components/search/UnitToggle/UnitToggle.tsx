import { type ChangeEvent } from 'react';
import type { Units } from '../../../utils/types';

const UNITS = ['metric', 'imperial'] as const;

interface UnitToggleProps {
  unit: Units;
  onUnitChange: (unit: Units) => void;
}

export function UnitToggle(props: UnitToggleProps) {
  function handleUnitChange(e: ChangeEvent<HTMLSelectElement>) {
    props.onUnitChange(e.target.value as Units);
  }

  return (
    <div className="wrapper-select">
      <select
        className="select"
        value={props.unit}
        id="unit-select"
        name="units"
        onChange={handleUnitChange}
      >
        {UNITS.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
    </div>
  );
}
