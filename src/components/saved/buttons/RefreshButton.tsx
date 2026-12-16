interface RefreshButtonProps {
  onRefresh: () => void;
}

export function RefreshButton({ onRefresh }: RefreshButtonProps) {
  return (
    <button className="btn btn-refresh" type="button" aria-label="Refresh Card" onClick={onRefresh}>
      Refresh
    </button>
  );
}
