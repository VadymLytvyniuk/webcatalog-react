export function Panel({
  query,
  category,
  categories,
  sortValue,
  onQueryChange,
  onCategoryChange,
  onSortChange,
  onReset,
  children,
}) {
  return (
    <aside className="toolbar" aria-label="Фільтри та сортування каталогу">
      <div className="toolbar-search">
        <label htmlFor="catalog-search">Пошук за моделлю або характеристикою</label>
        <input
          id="catalog-search"
          type="search"
          value={query}
          placeholder="Наприклад, Catalyst, MikroTik..."
          onChange={(e) => onQueryChange(e.target.value)}
        />
      </div>

      <div className="toolbar-item">
        <label htmlFor="catalog-category">Категорія</label>
        <select
          id="catalog-category"
          value={category}
          onChange={(e) => onCategoryChange(e.target.value)}
        >
          <option value="all">Усі категорії</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div className="toolbar-item">
        <label htmlFor="catalog-sort">Сортування</label>
        <select
          id="catalog-sort"
          value={sortValue}
          onChange={(e) => onSortChange(e.target.value)}
        >
          <option value="default">За замовчуванням</option>
          <option value="price-asc">Ціна: за зростанням</option>
          <option value="price-desc">Ціна: за спаданням</option>
          <option value="ports-asc">Кількість портів: за зростанням</option>
          <option value="ports-desc">Кількість портів: за спаданням</option>
        </select>
      </div>

      <button className="button toolbar-reset" type="button" onClick={onReset}>
        Скинути
      </button>

      {children}
    </aside>
  );
}