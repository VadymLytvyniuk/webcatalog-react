export function Loading({ message = "Завантажуємо каталог пристроїв..." }) {
  return (
    <div className="card" role="status" aria-busy="true">
      <p>{message}</p>
    </div>
  );
}