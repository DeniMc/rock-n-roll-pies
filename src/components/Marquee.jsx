import './Marquee.css';

const DEFAULT_ITEMS = ['Hot pies', 'Cold beer', 'Loud tunes', 'Handmade in Berlin'];

/** Scrolling ticker strip. The list is rendered twice so the loop is seamless. */
export default function Marquee({ items = DEFAULT_ITEMS, tilt = -2, variant = 'pink' }) {
  const row = (hidden) => (
    <ul className="marquee__row" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item}>
          {item}
          <span className="marquee__star" aria-hidden="true">
            ★
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className={`marquee marquee--${variant}`} style={{ '--tilt': `${tilt}deg` }}>
      <div className="marquee__track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
