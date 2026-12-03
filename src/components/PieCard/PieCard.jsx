import './PieCard.css';

export default function PieCard({ pie, index = 0 }) {
  return (
    <article className="pie-card" style={{ '--tilt': `${index % 2 === 0 ? -1.5 : 1.5}deg` }}>
      <div className="pie-card__img">
        <img src={pie.image} alt={`${pie.name}, the album-cover artwork for this pie`} loading="lazy" width="600" height="600" />
        <span className="pie-card__track">Track {String(index + 1).padStart(2, '0')}</span>
      </div>
      <div className="pie-card__body">
        <h3 className="pie-card__name">{pie.name}</h3>
        <p className="pie-card__desc">{pie.description}</p>
        {pie.tags.length > 0 && (
          <ul className="pie-card__tags" aria-label="Dietary info">
            {pie.tags.map((tag) => (
              <li key={tag} className={`tag tag--${tag.toLowerCase()}`}>
                {tag}
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
