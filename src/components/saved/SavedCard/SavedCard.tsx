import type { SavedLocation } from '../../../utils/types';
import { RefreshButton } from '../buttons/RefreshButton';
import { RemoveButton } from '../buttons/RemoveButton';

type SavedCardProps = SavedLocation & {
  onRemove: () => void;
  onRefresh: () => void;
};

export function SavedCard(props: SavedCardProps) {
  const temperature = props.weather
    ? props.units === 'metric'
      ? props.weather.tempC
      : Math.round((props.weather.tempC * 9) / 5 + 32)
    : '—';

  function renderContent() {
    switch (props.status) {
      case 'idle':
        return <p className="text text-status">Not loaded yet</p>;
      case 'loading':
        return <p className="text text-status">Loading...</p>;
      case 'success':
        return (
          <h2 className="heading heading-secondary">
            {temperature}°{props.units === 'metric' ? 'C' : 'F'}
          </h2>
        );
      case 'error':
        return <p className="text text-status">{props.error ?? 'Could not load weather'}</p>;
    }
  }

  return (
    <div className="wrapper">
      <article className="card card-saved">
        <div className="wrapper-btn">
          <RemoveButton onRemove={props.onRemove} />
        </div>
        <div className="wrapper wrapper-info">
          <h3 className="heading heading-tertiary">{props.name}</h3>
          {renderContent()}
        </div>
        <RefreshButton onRefresh={props.onRefresh} />
      </article>
    </div>
  );
}
