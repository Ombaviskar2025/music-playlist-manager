import { useMemo, useState } from "react";
import Input from "./Input";
import SongRow from "./SongRow";

/**
 * Left-hand panel: the full song library, with search (title/artist) and
 * a genre filter. Renders loading / error / empty-results states.
 */
export default function LibraryPanel({
  songs,
  status,
  addedSongIds,
  onAddToPlaylist,
  activePlaylistName,
}) {
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("All");

  const genres = useMemo(() => {
    const unique = new Set(songs.map((s) => s.genre));
    return ["All", ...Array.from(unique).sort()];
  }, [songs]);

  const filteredSongs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return songs.filter((song) => {
      const matchesGenre = genre === "All" || song.genre === genre;
      const matchesQuery =
        !q ||
        song.title.toLowerCase().includes(q) ||
        song.artist.toLowerCase().includes(q);
      return matchesGenre && matchesQuery;
    });
  }, [songs, query, genre]);

  return (
    <section className="flex flex-col h-full min-h-0">
      <div className="px-4 pt-4 pb-3 border-b border-zinc-800 shrink-0">
        <h2 className="text-sm font-semibold text-zinc-100 mb-3">Song Library</h2>
        <div className="flex flex-col sm:flex-row gap-2">
          <Input
            placeholder="Search title or artist…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search songs"
          />
          <select
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            aria-label="Filter by genre"
            className="w-full sm:w-40 shrink-0 rounded-lg bg-zinc-800 border border-zinc-700 px-3 py-2 text-sm text-zinc-100 outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
          >
            {genres.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto thin-scroll p-3 sm:p-4 flex flex-col gap-2">
        {status === "loading" && (
          <div className="flex flex-col items-center justify-center gap-2 py-16 text-zinc-500 text-sm">
            <div className="h-5 w-5 rounded-full border-2 border-zinc-600 border-t-cyan-400 animate-spin" />
            Loading songs…
          </div>
        )}

        {status === "error" && (
          <div className="flex flex-col items-center justify-center gap-1 py-16 text-center px-4">
            <p className="text-sm text-red-400 font-medium">Couldn't load the song library.</p>
            <p className="text-xs text-zinc-500">
              Check that <code className="text-zinc-400">public/songs.json</code> exists and reload the page.
            </p>
          </div>
        )}

        {status === "ready" && filteredSongs.length === 0 && (
          <div className="flex flex-col items-center justify-center gap-1 py-16 text-center px-4">
            <p className="text-sm text-zinc-300 font-medium">No results</p>
            <p className="text-xs text-zinc-500">Try a different search term or genre.</p>
          </div>
        )}

        {status === "ready" &&
          filteredSongs.map((song) => (
            <SongRow
              key={song.id}
              song={song}
              variant="library"
              isAdded={addedSongIds.has(song.id)}
              onAdd={() => onAddToPlaylist(song.id)}
            />
          ))}
      </div>

      {activePlaylistName && (
        <div className="shrink-0 border-t border-zinc-800 px-4 py-2 text-[11px] text-zinc-500">
          Adding to <span className="text-zinc-300 font-medium">{activePlaylistName}</span>
        </div>
      )}
    </section>
  );
}
