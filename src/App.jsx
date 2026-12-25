import { useMemo, useState } from "react";
import devices from "./data/devices.json";
import { applyFilters, getCategories } from "./lib/catalog.js";
import { safeParse } from "./lib/safe.js";
import { Header } from "./components/Header.jsx";
import { Panel } from "./components/Panel.jsx";
import { Counter } from "./components/Counter.jsx";
import { CardList } from "./components/CardList.jsx";

const FAVORITES_STORAGE_KEY = "webcatalog_favorites_v1";

function isSafeImageUrl(url) {
  if (typeof url !== "string") return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (
    trimmed.startsWith("img/") ||
    trimmed.startsWith("./img/") ||
    trimmed.startsWith("/")
  ) {
    return true;
  }
  try {
    const parsed = new URL(trimmed, window.location.origin);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

function resolveImageSrc(image) {
  if (!isSafeImageUrl(image)) return "";
  const trimmed = image.trim();
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  const normalized = trimmed.replace(/^\.?\//, "");
  return `${import.meta.env.BASE_URL}${normalized}`;
}

function parseSortValue(sortValue) {
  switch (sortValue) {
    case "price-asc":
      return { sortField: "price", sortDirection: "asc" };
    case "price-desc":
      return { sortField: "price", sortDirection: "desc" };
    case "ports-asc":
      return { sortField: "ports", sortDirection: "asc" };
    case "ports-desc":
      return { sortField: "ports", sortDirection: "desc" };
    case "name-asc":
      return { sortField: "name", sortDirection: "asc" };
    case "name-desc":
      return { sortField: "name", sortDirection: "desc" };
    case "default":
    default:
      return { sortField: null, sortDirection: "asc" };
  }
}

function readInitialFavorites() {
  try {
    const raw = window.localStorage.getItem(FAVORITES_STORAGE_KEY);
    const parsed = safeParse(raw, []);
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
}

function writeFavorites(nextFavorites) {
  try {
    window.localStorage.setItem(
      FAVORITES_STORAGE_KEY,
      JSON.stringify(nextFavorites)
    );
  } catch {
    // Ігноруємо помилки квоти або обмежень сховища
  }
}

export function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [sortDir, setSortDir] = useState("default");
  const [favorites, setFavorites] = useState(() => readInitialFavorites());

  const categories = useMemo(() => getCategories(devices), []);

  const visibleItems = useMemo(() => {
    const { sortField, sortDirection } = parseSortValue(sortDir);

    return applyFilters(devices, {
      category: category || "all",
      query,
      sortField,
      sortDirection,
    });
  }, [query, category, sortDir]);

  function handleToggleFavorite(id) {
    const normalizedId = String(id);
    setFavorites((prev) => {
      const next = prev.includes(normalizedId)
        ? prev.filter((itemId) => itemId !== normalizedId)
        : [...prev, normalizedId];

      writeFavorites(next);
      return next;
    });
  }

  function handleReset() {
    setQuery("");
    setCategory("");
    setSortDir("default");
  }

  return (
    <div className="page-layout">
      <Header title="Каталог мережевого обладнання" activeNav="home" />

      <main className="container catalog-layout">
        <h1>Мережеве обладнання</h1>

        <Panel
          query={query}
          category={category || "all"}
          categories={categories}
          sortValue={sortDir}
          onQueryChange={setQuery}
          onCategoryChange={(value) =>
            setCategory(value === "all" ? "" : value)
          }
          onSortChange={setSortDir}
          onReset={handleReset}
        >
          <Counter
            filteredCount={visibleItems.length}
            totalCount={devices.length}
          />
        </Panel>

        <section className="cards">
          <h2>Список пристроїв у каталозі</h2>
          <CardList
            items={visibleItems}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            getImageSrc={(item) => resolveImageSrc(item.image)}
            getDetailsHref={(item) =>
              `#item-${encodeURIComponent(String(item.id ?? ""))}`
            }
          />
        </section>
      </main>

      <footer className="site-footer">
        <h2>Про автора</h2>
        <p>
          Литвинюк Вадим, група КІ
          <br />
          Спеціальність: 123 &quot;Комп&apos;ютерна інженерія&quot;
        </p>
        <hr />
        <p>Навчальний проєкт із дисципліни «Веб-технології»</p>
      </footer>
    </div>
  );
}

export default App;