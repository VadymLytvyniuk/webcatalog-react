export function FavoriteButton({ isFavorite, onToggle }) {
  return (
    <button
      type="button"
      className={isFavorite ? "button card__fav-btn is-favorite" : "button card__fav-btn"}
      aria-pressed={isFavorite}
      onClick={onToggle}
    >
      {isFavorite ? "В обраному ♥" : "В обране ♡"}
    </button>
  );
}