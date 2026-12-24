export function Header({ title = "Каталог мережевого обладнання", activeNav = "home" }) {
  return (
    <header className="site-header">
      <p>{title}</p>
      <nav aria-label="Головне меню">
        <ul>
          <li>
            <a href="#catalog" className={activeNav === "home" ? "active" : undefined}>
              Головна
            </a>
          </li>
          <li>
            <a href="#details" className="js-details-disabled" aria-disabled="true">
              Деталі пристрою
            </a>
          </li>
          <li>
            <a href="#add">Додати пристрій</a>
          </li>
        </ul>
      </nav>
    </header>
  );
}