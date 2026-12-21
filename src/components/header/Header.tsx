import { NavLink } from 'react-router';

export function Header() {
  return (
    <header className="header">
      <nav className="nav">
        <NavLink to="/catalog">Catalog</NavLink>
        <NavLink to="/about">About</NavLink>
      </nav>
    </header>
  );
}
