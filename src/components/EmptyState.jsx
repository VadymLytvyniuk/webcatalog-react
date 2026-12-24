export function EmptyState({
  title = "Записів не знайдено",
  message = "За заданими параметрами пристроїв не знайдено.",
}) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p>{message}</p>
    </div>
  );
}