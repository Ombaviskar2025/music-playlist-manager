import { useCallback, useEffect, useState } from "react";
import { loadPlaylists, savePlaylists } from "../utils/storage";
import { generateId } from "../utils/format";

/**
 * Owns all playlist state (create / rename / delete / add song / remove
 * song / reorder) and keeps it in sync with localStorage.
 *
 * Playlist shape: { id, name, songIds: string[] }
 * Storing song *ids* (not full song objects) keeps playlists small and
 * means the song library stays the single source of truth for song data.
 */
export function usePlaylists() {
  const [playlists, setPlaylists] = useState(() => loadPlaylists());

  useEffect(() => {
    savePlaylists(playlists);
  }, [playlists]);

  const nameExists = useCallback(
    (name, ignoreId) =>
      playlists.some(
        (p) =>
          p.id !== ignoreId &&
          p.name.trim().toLowerCase() === name.trim().toLowerCase()
      ),
    [playlists]
  );

  const createPlaylist = useCallback(
    (name) => {
      const trimmed = name.trim();
      if (!trimmed) return { ok: false, error: "Playlist name is required." };
      if (nameExists(trimmed)) {
        return { ok: false, error: "A playlist with this name already exists." };
      }
      const newPlaylist = { id: generateId("pl"), name: trimmed, songIds: [] };
      setPlaylists((prev) => [...prev, newPlaylist]);
      return { ok: true, playlist: newPlaylist };
    },
    [nameExists]
  );

  const renamePlaylist = useCallback(
    (playlistId, newName) => {
      const trimmed = newName.trim();
      if (!trimmed) return { ok: false, error: "Playlist name is required." };
      if (nameExists(trimmed, playlistId)) {
        return { ok: false, error: "A playlist with this name already exists." };
      }
      setPlaylists((prev) =>
        prev.map((p) => (p.id === playlistId ? { ...p, name: trimmed } : p))
      );
      return { ok: true };
    },
    [nameExists]
  );

  const deletePlaylist = useCallback((playlistId) => {
    setPlaylists((prev) => prev.filter((p) => p.id !== playlistId));
  }, []);

  const addSongToPlaylist = useCallback((playlistId, songId) => {
    setPlaylists((prev) =>
      prev.map((p) => {
        if (p.id !== playlistId) return p;
        if (p.songIds.includes(songId)) return p; // no duplicates
        return { ...p, songIds: [...p.songIds, songId] };
      })
    );
  }, []);

  const removeSongFromPlaylist = useCallback((playlistId, songId) => {
    setPlaylists((prev) =>
      prev.map((p) =>
        p.id === playlistId
          ? { ...p, songIds: p.songIds.filter((id) => id !== songId) }
          : p
      )
    );
  }, []);

  const reorderSong = useCallback((playlistId, fromIndex, toIndex) => {
    setPlaylists((prev) =>
      prev.map((p) => {
        if (p.id !== playlistId) return p;
        if (
          toIndex < 0 ||
          toIndex >= p.songIds.length ||
          fromIndex === toIndex
        ) {
          return p;
        }
        const next = [...p.songIds];
        const [moved] = next.splice(fromIndex, 1);
        next.splice(toIndex, 0, moved);
        return { ...p, songIds: next };
      })
    );
  }, []);

  const moveSongUp = useCallback(
    (playlistId, index) => reorderSong(playlistId, index, index - 1),
    [reorderSong]
  );

  const moveSongDown = useCallback(
    (playlistId, index) => reorderSong(playlistId, index, index + 1),
    [reorderSong]
  );

  return {
    playlists,
    createPlaylist,
    renamePlaylist,
    deletePlaylist,
    addSongToPlaylist,
    removeSongFromPlaylist,
    reorderSong,
    moveSongUp,
    moveSongDown,
  };
}
