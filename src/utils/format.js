/**
 * Formats a duration given in seconds as mm:ss.
 * e.g. 214 -> "3:34"
 */
export function formatDuration(totalSeconds) {
  if (!Number.isFinite(totalSeconds) || totalSeconds < 0) return "0:00";
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = Math.floor(totalSeconds % 60);
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

/**
 * Formats a total duration in seconds as a human summary, e.g.
 * "8 songs · 32 min". Rounds to the nearest minute (minimum 1 if > 0s).
 */
export function formatPlaylistSummary(songCount, totalSeconds) {
  const songLabel = songCount === 1 ? "song" : "songs";
  const totalMinutesRaw = totalSeconds / 60;
  let minutes = Math.round(totalMinutesRaw);
  if (totalSeconds > 0 && minutes === 0) minutes = 1;
  const minLabel = minutes === 1 ? "min" : "min";
  return `${songCount} ${songLabel} · ${minutes} ${minLabel}`;
}

/** Generates a reasonably unique id for client-side created records. */
export function generateId(prefix = "id") {
  return `${prefix}_${Date.now().toString(36)}_${Math.random()
    .toString(36)
    .slice(2, 8)}`;
}
