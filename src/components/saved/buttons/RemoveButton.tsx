interface RemoveButtonProps {
  onRemove: () => void;
}

export function RemoveButton({ onRemove }: RemoveButtonProps) {
  return (
    <button
      className="btn btn-remove"
      type="button"
      aria-label="Remove Location"
      onClick={onRemove}
    ></button>
  );
}
