import { useState } from "react";
import SongRow from "./SongRow";
import { formatPlaylistSummary } from "../utils/format";

/**
 * Right-hand panel: the active playlist's song list. Supports reordering
 * both via up/down buttons (works everywhere, including touch) and via
 * native HTML5 drag-and-drop (desktop-friendly bonus on top of that).
 */
export default function PlaylistDetail({
  playlist,
  songsById,
  totalDuration,
  onRemoveSong,
  onMoveUp,
  onMoveDown,
  onReorder,
  currentSongId,
  onPlaySong,
}) {
  const [dragIndex, setDragIndex] = useState(null);
  const [overIndex, setOverIndex] = useState(null);

  if (!playlist) {
    return (
      <section className="flex h-full min-h-0 flex-col items-center justify-center text-center px-6">
        <p className="text-sm text-zinc-300 font-medium">Select a playlist</p>
        <p className="text-xs text-zinc-500 mt-1">
          Choose a playlist on the left, or create a new one, to see its songs here.
        </p>
      </section>
    );
  }

  const songs = playlist.songIds
    .map((id) => songsById.get(id))
    .filter(Boolean);

  function handleDragStart(index) {
    setDragIndex(index);
  }

  function handleDragOver(e, index) {
    e.preventDefault();
    setOverIndex(index);
  }

  function handleDrop(index) {
    if (dragIndex !== null && dragIndex !== index) {
      onReorder(dragIndex, index);
    }
    setDragIndex(null);
    setOverIndex(null);
  }

  function handleDragEnd() {
    setDragIndex(null);
    setOverIndex(null);
  }

  return (
    <section className="flex flex-col h-full min-h-0">
      <div className="px-4 pt-4 pb-3 border-b border-zinc-800 shrink-0">
        <h2 className="text-sm font-semibold text-zinc-100 truncate">{playlist.name}</h2>
        <p className="text-xs text-zinc-500 mt-0.5">
          {formatPlaylistSummary(songs.length, totalDuration)}
        </p>
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto thin-scroll p-3 sm:p-4 flex flex-col gap-2">
        {songs.length === 0 && (
          <div className="flex flex-col items-center justify-center gap-1 py-16 text-center px-4">
            <p className="text-sm text-zinc-300 font-medium">This playlist is empty</p>
            <p className="text-xs text-zinc-500">
              Add songs from the library on the left to get started.
            </p>
          </div>
        )}

        {songs.map((song, index) => (
          <SongRow
            key={song.id}
            song={song}
            variant="playlist"
            isFirst={index === 0}
            isLast={index === songs.length - 1}
            isPlaying={song.id === currentSongId}
            onPlay={() => onPlaySong(index)}
            onMoveUp={() => onMoveUp(index)}
            onMoveDown={() => onMoveDown(index)}
            onRemove={() => onRemoveSong(song.id)}
            draggable
            onDragStart={() => handleDragStart(index)}
            onDragOver={(e) => handleDragOver(e, index)}
            onDrop={() => handleDrop(index)}
            onDragEnd={handleDragEnd}
            isDragOver={overIndex === index && dragIndex !== index}
          />
        ))}
      </div>
    </section>
  );
}
