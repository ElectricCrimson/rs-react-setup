import type { CharacterPreview } from '../../api/RickAndMortyApi';

export function CardPreview(props: CharacterPreview) {
  return (
    <article className="card card-result">
      <div className="wrapper wrapper-img">
        <img className="card-image" src={props.image} alt={props.name} />
      </div>
      <div className="wrapper wrapper-info">
        <h3 className="heading heading-tertiary">{props.name}</h3>
        <p className="text text-card">Species: {props.species}</p>
        <p className="text text-card">Status: {props.status}</p>
      </div>
    </article>
  );
}
