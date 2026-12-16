function handleRefreshClick() {
  console.log('clicked');
}

export function RefreshButton() {
  return (
    <button
      className="btn btn-refresh"
      type="button"
      aria-label="Refresh Card"
      onClick={handleRefreshClick}
    >
      Refresh
    </button>
  );
}
