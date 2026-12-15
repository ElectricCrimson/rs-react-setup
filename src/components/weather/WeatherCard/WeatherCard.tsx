import { SaveLocationButton } from '../SaveLocationButton/SaveLocationButton';
import type { Units } from '../../../utils/types';

interface ResultData {
  id: string;
  name: string;
  units: Units;
  weather?: {
    tempC: number;
  };
}

export function WeatherCard(props: ResultData) {
  const temperature = props.weather
    ? props.units === 'metric'
      ? props.weather.tempC
      : Math.round((props.weather.tempC * 9) / 5 + 32)
    : '—';

  return (
    <div className="wrapper">
      <article className="card card-result">
        <div className="wrapper wrapper-title">
          <h3 className="heading heading-tertiary">{props.name}</h3>
          <SaveLocationButton />
        </div>
        <h2 className="heading heading-secondary">
          {temperature}°{props.units === 'metric' ? 'C' : 'F'}
        </h2>
      </article>
    </div>
  );
}
