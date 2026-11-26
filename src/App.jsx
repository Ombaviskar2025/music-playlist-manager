import { useMemo, useState } from "react";
import { useSongLibrary } from "./hooks/useSongLibrary";
import { usePlaylists } from "./hooks/usePlaylists";
import { usePlayer } from "./hooks/usePlayer";
import LibraryPanel from "./components/LibraryPanel";
import PlaylistSidebar from "./components/PlaylistSidebar";
import PlaylistDetail from "./components/PlaylistDetail";
import PlayerBar from "./components/PlayerBar";
import PlaylistFormModal from "./components/PlaylistFormModal";
import ConfirmDeleteModal from "./components/ConfirmDeleteModal";

export default function App() {
  const { songs, status } = useSongLibrary();
  const {
    playlists,
    createPlaylist,
    renamePlaylist,
    deletePlaylist,
    addSongToPlaylist,
    removeSongFromPlaylist,
    reorderSong,
    moveSongUp,
    moveSongDown,
  } = usePlaylists();

  const [activePlaylistId, setActivePlaylistId] = useState(null);
  const [formModal, setFormModal] = useState(null); // { mode, playlist? }
  const [playlistToDelete, setPlaylistToDelete] = useState(null);

  const songsById = useMemo(() => {
    const map = new Map();
    songs.forEach((s) => map.set(s.id, s));
    return map;
  }, [songs]);

  const activePlaylist = useMemo(
    () => playlists.find((p) => p.id === activePlaylistId) ?? null,
    [playlists, activePlaylistId]
  );

  const activePlaylistSongs = useMemo(() => {
    if (!activePlaylist) return [];
    return activePlaylist.songIds.map((id) => songsById.get(id)).filter(Boolean);
  }, [activePlaylist, songsById]);

  const activePlaylistSongIds = useMemo(
    () => new Set(activePlaylist?.songIds ?? []),
    [activePlaylist]
  );

  function getPlaylistDuration(playlist) {
    return playlist.songIds.reduce((total, id) => {
      const song = songsById.get(id);
      return total + (song?.duration ?? 0);
    }, 0);
  }

  const activePlaylistDuration = activePlaylist
    ? getPlaylistDuration(activePlaylist)
    : 0;

  const player = usePlayer(activePlaylistSongs);

  // ---- Playlist CRUD handlers -------------------------------------------

  function openCreateModal() {
    setFormModal({ mode: "create" });
  }

  function openRenameModal(playlist) {
    setFormModal({ mode: "rename", playlist });
  }

  function handleFormSubmit(name) {
    if (formModal.mode === "create") {
      const result = createPlaylist(name);
      if (result.ok) {
        setActivePlaylistId(result.playlist.id);
        setFormModal(null);
      }
      return result;
    }
    const result = renamePlaylist(formModal.playlist.id, name);
    if (result.ok) setFormModal(null);
    return result;
  }

  function handleConfirmDelete() {
    if (!playlistToDelete) return;
    deletePlaylist(playlistToDelete.id);
    if (activePlaylistId === playlistToDelete.id) {
      setActivePlaylistId(null);
    }
    setPlaylistToDelete(null);
  }

  // ---- Add-to-playlist from the library ---------------------------------

  function handleAddToLibrarySelection(songId) {
    if (!activePlaylist) {
      // No playlist selected yet — nudge the user to create/select one.
      openCreateModal();
      return;
    }
    addSongToPlaylist(activePlaylist.id, songId);
  }

  return (
    <div className="min-h-screen flex flex-col bg-zinc-950 text-zinc-100">
      <header className="shrink-0 border-b border-zinc-800 px-4 sm:px-6 py-3 flex items-center gap-2">
        <span className="text-lg">🎵</span>
        <h1 className="text-base sm:text-lg font-semibold">Music Playlist Manager</h1>
      </header>

      <main className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-[1.1fr_0.8fr_1.1fr]">
        <div className="min-h-0 border-b lg:border-b-0 lg:border-r border-zinc-800 h-[70vh] lg:h-auto">
          <LibraryPanel
            songs={songs}
            status={status}
            addedSongIds={activePlaylistSongIds}
            onAddToPlaylist={handleAddToLibrarySelection}
            activePlaylistName={activePlaylist?.name}
          />
        </div>

        <div className="min-h-0 border-b lg:border-b-0 lg:border-r border-zinc-800 h-[50vh] lg:h-auto">
          <PlaylistSidebar
            playlists={playlists}
            activePlaylistId={activePlaylistId}
            onSelect={setActivePlaylistId}
            onCreate={openCreateModal}
            onRename={openRenameModal}
            onDelete={setPlaylistToDelete}
            getPlaylistDuration={getPlaylistDuration}
          />
        </div>

        <div className="min-h-0 h-[70vh] lg:h-auto">
          <PlaylistDetail
            playlist={activePlaylist}
            songsById={songsById}
            totalDuration={activePlaylistDuration}
            onRemoveSong={(songId) =>
              removeSongFromPlaylist(activePlaylist.id, songId)
            }
            onMoveUp={(index) => moveSongUp(activePlaylist.id, index)}
            onMoveDown={(index) => moveSongDown(activePlaylist.id, index)}
            onReorder={(from, to) => reorderSong(activePlaylist.id, from, to)}
            currentSongId={player.currentSong?.id}
            onPlaySong={player.playSongAt}
          />
        </div>
      </main>

      <PlayerBar
        song={player.currentSong}
        isPlaying={player.isPlaying}
        elapsed={player.elapsed}
        onTogglePlay={player.togglePlay}
        onNext={player.goNext}
        onPrevious={player.goPrevious}
        hasNext={player.hasNext}
        hasPrevious={player.hasPrevious}
      />

      <PlaylistFormModal
        open={!!formModal}
        mode={formModal?.mode}
        initialName={formModal?.mode === "rename" ? formModal.playlist.name : ""}
        onClose={() => setFormModal(null)}
        onSubmit={handleFormSubmit}
      />

      <ConfirmDeleteModal
        open={!!playlistToDelete}
        playlistName={playlistToDelete?.name}
        onCancel={() => setPlaylistToDelete(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
