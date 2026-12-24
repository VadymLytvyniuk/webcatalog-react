export function Counter({ text }) {
  return (
    <p id="results-count" aria-live="polite">
      {text}
    </p>
  );
}