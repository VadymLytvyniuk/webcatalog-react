import { FavoriteButton } from "./FavoriteButton.jsx";

export function Card({ item, isFavorite, onToggleFavorite, imageSrc, detailsHref }) {
  const cardClass = item.featured ? "card card--featured" : "card";
  const imgAlt = item.name
    ? `Зображення пристрою ${item.vendor ?? ""} ${item.name}`.trim()
    : "Зображення мережевого пристрою";
  const detailsLabel = item.name
    ? `Детальніше про ${item.vendor ?? ""} ${item.name}`.trim()
    : "Детальніше";

  return (
    <article className={cardClass} data-id={String(item.id ?? "")}>
      <h3>{item.name ?? ""}</h3>
      {imageSrc && (
        <img
          src={imageSrc}
          alt={imgAlt}
          width={400}
          height={300}
          loading="lazy"
        />
      )}
      <dl className="list">
        <dt>Категорія:</dt>
        <dd>{item.category ?? ""}</dd>

        <dt>Виробник:</dt>
        <dd>{item.vendor ?? ""}</dd>

        <dt>Кількість портів:</dt>
        <dd>{item.ports ?? ""}</dd>

        <dt>Пропускна здатність:</dt>
        <dd>{item.throughput != null ? `${item.throughput} Гбіт/с` : ""}</dd>

        <dt>Ціна:</dt>
        <dd>{item.price !== undefined ? `${item.price} $` : ""}</dd>
      </dl>

      {Array.isArray(item.tags) && item.tags.length > 0 && (
        <ul>
          {item.tags.map((tag) => (
            <li key={tag} className="tag">
              {String(tag)}
            </li>
          ))}
        </ul>
      )}

      <FavoriteButton
        isFavorite={isFavorite}
        onToggle={() => onToggleFavorite(String(item.id ?? ""))}
      />

      <p>
        <a href={detailsHref}>{detailsLabel}</a>
      </p>
    </article>
  );
}