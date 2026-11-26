import { formatPlaylistSummary } from "../utils/format";

/**
 * A single playlist entry in the sidebar list. Clicking selects it as the
 * active playlist; rename/delete are exposed as small icon buttons that
 * stop propagation so they don't also trigger selection.
 */
export default function PlaylistCard({
  playlist,
  totalDuration,
  isActive,
  onSelect,
  onRename,
  onDelete,
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`group w-full text-left rounded-lg border px-3 py-2.5 transition-colors
        ${isActive
          ? "bg-cyan-400/10 border-cyan-400/50"
          : "bg-zinc-900/60 border-zinc-800 hover:border-zinc-700"}`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p
            className={`truncate text-sm font-medium ${isActive ? "text-cyan-300" : "text-zinc-100"}`}
          >
            {playlist.name}
          </p>
          <p className="text-xs text-zinc-500 mt-0.5">
            {formatPlaylistSummary(playlist.songIds.length, totalDuration)}
          </p>
        </div>
        <div className="shrink-0 flex items-center gap-1 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
          <span
            role="button"
            tabIndex={0}
            onClick={(e) => {
              e.stopPropagation();
              onRename();
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.stopPropagation();
                onRename();
              }
            }}
            className="h-6 w-6 rounded-md flex items-center justify-center text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100 text-xs"
            title="Rename playlist"
            aria-label="Rename playlist"
          >
            ✎
          </span>
          <span
            role="button"
            tabIndex={0}
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.stopPropagation();
                onDelete();
              }
            }}
            className="h-6 w-6 rounded-md flex items-center justify-center text-zinc-400 hover:bg-red-500/20 hover:text-red-400 text-xs"
            title="Delete playlist"
            aria-label="Delete playlist"
          >
            ✕
          </span>
        </div>
      </div>
    </button>
  );
}
