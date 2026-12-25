export function safeParse(raw, fallback = null) {
  if (typeof raw !== "string" || raw.trim() === "") {
    return fallback;
  }

  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}