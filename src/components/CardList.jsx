import { Card } from "./Card.jsx";
import { EmptyState } from "./EmptyState.jsx";

export function CardList({
  items,
  favorites,
  onToggleFavorite,
  getImageSrc,
  getDetailsHref,
  emptyMessage,
}) {
  if (!Array.isArray(items) || items.length === 0) {
    return <EmptyState message={emptyMessage} />;
  }

  return (
    <div id="catalog-list">
      {items.map((item) => {
        const itemId = String(item.id ?? "");
        return (
          <Card
            key={item.id}
            item={item}
            isFavorite={Array.isArray(favorites) && favorites.includes(itemId)}
            onToggleFavorite={onToggleFavorite}
            imageSrc={getImageSrc ? getImageSrc(item) : item.image}
            detailsHref={getDetailsHref ? getDetailsHref(item) : `#item-${encodeURIComponent(itemId)}`}
          />
        );
      })}
    </div>
  );
}