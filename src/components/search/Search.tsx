import { type ChangeEvent, type SubmitEvent } from 'react';

interface SearchProps {
  name: string;
  onNameChange: (name: string) => void;
  onSubmit: () => void;
}

export function Search(props: SearchProps) {
  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    props.onNameChange(e.target.value);
  }

  function handleFormSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    props.onSubmit();
  }

  return (
    <form className="form" onSubmit={handleFormSubmit}>
      <label aria-label="Character Name Search">
        <input
          className="input"
          id="input"
          type="text"
          placeholder="Enter a name..."
          value={props.name}
          onChange={handleChange}
        />
      </label>
      <button className="btn btn-search" type="submit">
        Search
      </button>
    </form>
  );
}
