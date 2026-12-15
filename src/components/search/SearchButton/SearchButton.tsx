function handleClick(e: EventTarget) {
  console.log('clicked');
  console.log(e);
}

export function SearchButton() {
  return (
    <button className="btn btn-search" type="button" onClick={(e) => handleClick(e.target)}>
      Search
    </button>
  );
}
