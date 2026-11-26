const PLAYLISTS_KEY = "mpm:playlists";

/**
 * Reads playlists from localStorage. Returns an empty array if nothing is
 * stored yet, or if the stored value can't be parsed (corrupt/old shape).
 */
export function loadPlaylists() {
  try {
    const raw = localStorage.getItem(PLAYLISTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.warn("Could not read playlists from localStorage:", err);
    return [];
  }
}

/**
 * Persists playlists to localStorage. Fails silently (with a console
 * warning) if storage is unavailable or full — the app still works for
 * the current session, it just won't survive a refresh.
 */
export function savePlaylists(playlists) {
  try {
    localStorage.setItem(PLAYLISTS_KEY, JSON.stringify(playlists));
  } catch (err) {
    console.warn("Could not save playlists to localStorage:", err);
  }
}
