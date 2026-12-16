import heartIcon from '../../../assets/icons/heart.svg';
import heartIconActive from '../../../assets/icons/heart-active.svg';

interface SaveLocationButtonProps {
  onSave: () => void;
  isSaved: boolean;
}

export function SaveLocationButton({ onSave, isSaved }: SaveLocationButtonProps) {
  return (
    <button
      className="btn btn-save"
      type="button"
      disabled={isSaved}
      onClick={onSave}
      aria-label={isSaved ? 'Saved' : 'Save Location'}
    >
      <img className="heart-icon" src={isSaved ? heartIconActive : heartIcon} alt="" />
    </button>
  );
}
