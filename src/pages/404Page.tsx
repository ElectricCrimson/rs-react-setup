import { Link } from 'react-router';

export function NotFoundPage() {
  return (
    <section className="section" id="section-404">
      <div className="wrapper">
        <h2 className="heading heading-secondary">Page Not Found</h2>
        <Link className="link" to="/">
          Back to home
        </Link>
      </div>
    </section>
  );
}
