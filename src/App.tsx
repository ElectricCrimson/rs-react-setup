import { Outlet } from 'react-router';
import { Header } from './components/header/Header';

export function App() {
  return (
    <>
      <Header />
      <main className="main">
        <h1 className="heading heading-primary">Character Catalog</h1>
        <Outlet />
      </main>
    </>
  );
}
