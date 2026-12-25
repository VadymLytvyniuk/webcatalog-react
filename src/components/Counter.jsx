export function Counter({ filteredCount, totalCount }) {
  return (
    <p id="results-count" aria-live="polite">
      Знайдено: {filteredCount} з {totalCount}
    </p>
  );
}