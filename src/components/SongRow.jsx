import { formatDuration } from "../utils/format";
import Button from "./Button";

/**
 * A single song row. Reused in two contexts:
 *  - the Library panel: shows an "Add" button (with an "Added" disabled
 *    state once it's already in the active playlist)
 *  - inside a Playlist panel: shows reorder (up/down) and remove buttons,
 *    and supports native drag-and-drop reordering.
 */
export default function SongRow({
  song,
  variant = "library", // "library" | "playlist"
  isAdded = false,
  onAdd,
  onRemove,
  onMoveUp,
  onMoveDown,
  isFirst = false,
  isLast = false,
  isPlaying = false,
  onPlay,
  draggable = false,
  onDragStart,
  onDragOver,
  onDrop,
  onDragEnd,
  isDragOver = false,
}) {
  return (
    <div
      draggable={draggable}
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDrop={onDrop}
      onDragEnd={onDragEnd}
      className={`group flex items-center gap-3 rounded-lg px-3 py-2.5 border transition-colors
        ${isPlaying ? "bg-cyan-400/10 border-cyan-400/40" : "bg-zinc-900/60 border-zinc-800 hover:border-zinc-700"}
        ${isDragOver ? "border-cyan-400 border-dashed" : ""}`}
    >
      {variant === "playlist" && draggable && (
        <span
          className="drag-handle shrink-0 text-zinc-600 select-none px-0.5"
          title="Drag to reorder"
          aria-hidden="true"
        >
          ⋮⋮
        </span>
      )}

      <button
        type="button"
        onClick={onPlay}
        disabled={!onPlay}
        className={`shrink-0 h-8 w-8 rounded-full flex items-center justify-center text-xs
          ${onPlay ? "bg-zinc-800 hover:bg-zinc-700 text-zinc-200 cursor-pointer" : "bg-zinc-800/60 text-zinc-600 cursor-default"}`}
        title={onPlay ? "Play this song" : undefined}
      >
        {isPlaying ? "▮▮" : "▶"}
      </button>

      <div className="min-w-0 flex-1 text-left">
        <p className="truncate text-sm font-medium text-zinc-100">{song.title}</p>
        <p className="truncate text-xs text-zinc-400">
          {song.artist} <span className="text-zinc-600">·</span> {song.genre}
        </p>
      </div>

      <span className="shrink-0 text-xs tabular-nums text-zinc-500">
        {formatDuration(song.duration)}
      </span>

      {variant === "library" && (
        <Button
          size="sm"
          variant={isAdded ? "ghost" : "primary"}
          disabled={isAdded}
          onClick={onAdd}
          className="shrink-0 w-[76px]"
        >
          {isAdded ? "Added" : "Add"}
        </Button>
      )}

      {variant === "playlist" && (
        <div className="shrink-0 flex items-center gap-1">
          <button
            type="button"
            onClick={onMoveUp}
            disabled={isFirst}
            className="h-7 w-7 rounded-md text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100 disabled:opacity-30 disabled:hover:bg-transparent"
            title="Move up"
            aria-label="Move up"
          >
            ↑
          </button>
          <button
            type="button"
            onClick={onMoveDown}
            disabled={isLast}
            className="h-7 w-7 rounded-md text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100 disabled:opacity-30 disabled:hover:bg-transparent"
            title="Move down"
            aria-label="Move down"
          >
            ↓
          </button>
          <button
            type="button"
            onClick={onRemove}
            className="h-7 w-7 rounded-md text-zinc-400 hover:bg-red-500/20 hover:text-red-400"
            title="Remove from playlist"
            aria-label="Remove from playlist"
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
}
