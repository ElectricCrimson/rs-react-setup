import heartIcon from '../../../assets/icons/heart.svg';

function handleSaveClick() {
  console.log('clicked');
}

export function SaveLocationButton() {
  return (
    <button
      className="btn btn-save"
      type="button"
      aria-label="Save Location"
      onClick={handleSaveClick}
    >
      <img className="heart-icon" src={heartIcon} alt="" />
    </button>
  );
}
