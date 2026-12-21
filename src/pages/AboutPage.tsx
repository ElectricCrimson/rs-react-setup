import { lorem } from '../utils/mockData';

export function AboutPage() {
  return (
    <section className="section" id="section-about">
      <div className="wrapper">
        <p className="text">{lorem}</p>
        <a
          className="link"
          href="https://rs.school/courses/reactjs"
          target="_blank"
          rel="noreferrer"
        >
          RS School React Course
        </a>
      </div>
    </section>
  );
}
