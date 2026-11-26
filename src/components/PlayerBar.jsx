import { formatDuration } from "../utils/format";

/**
 * "Now Playing" bar pinned to the bottom of the viewport. No real audio
 * is wired up (per the assignment) — Play/Pause/Next/Previous just walk
 * an index through the active playlist's song list, and a fake elapsed
 * timer advances every second while "playing" for a touch of realism.
 */
export default function PlayerBar({
  song,
  isPlaying,
  elapsed,
  onTogglePlay,
  onNext,
  onPrevious,
  hasNext,
  hasPrevious,
}) {
  if (!song) {
    return (
      <div className="sticky bottom-0 inset-x-0 border-t border-zinc-800 bg-zinc-950/95 backdrop-blur px-4 py-3 text-center text-xs text-zinc-600">
        Nothing queued — add a song to a playlist and hit play to get started.
      </div>
    );
  }

  const progressPct = song.duration
    ? Math.min(100, (elapsed / song.duration) * 100)
    : 0;

  return (
    <div className="sticky bottom-0 inset-x-0 border-t border-zinc-800 bg-zinc-950/95 backdrop-blur px-3 sm:px-4 py-2.5">
      <div className="mx-auto flex max-w-5xl items-center gap-3 sm:gap-4">
        <div className="min-w-0 flex-1 sm:flex-none sm:w-48">
          <p className="truncate text-sm font-medium text-zinc-100">{song.title}</p>
          <p className="truncate text-xs text-zinc-500">{song.artist}</p>
        </div>

        <div className="flex flex-1 flex-col items-center gap-1 max-w-md mx-auto">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onPrevious}
              disabled={!hasPrevious}
              className="text-zinc-300 hover:text-white disabled:opacity-30 disabled:hover:text-zinc-300 text-base"
              aria-label="Previous"
              title="Previous"
            >
              ⏮
            </button>
            <button
              type="button"
              onClick={onTogglePlay}
              className="h-8 w-8 rounded-full bg-cyan-400 text-zinc-950 flex items-center justify-center hover:bg-cyan-300 text-sm"
              aria-label={isPlaying ? "Pause" : "Play"}
              title={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? "▮▮" : "▶"}
            </button>
            <button
              type="button"
              onClick={onNext}
              disabled={!hasNext}
              className="text-zinc-300 hover:text-white disabled:opacity-30 disabled:hover:text-zinc-300 text-base"
              aria-label="Next"
              title="Next"
            >
              ⏭
            </button>
          </div>
          <div className="hidden sm:flex w-full items-center gap-2">
            <span className="text-[10px] tabular-nums text-zinc-500 w-8 text-right">
              {formatDuration(elapsed)}
            </span>
            <div className="h-1 flex-1 rounded-full bg-zinc-800 overflow-hidden">
              <div
                className="h-full bg-cyan-400"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <span className="text-[10px] tabular-nums text-zinc-500 w-8">
              {formatDuration(song.duration)}
            </span>
          </div>
        </div>

        <div className="hidden sm:block w-48" aria-hidden="true" />
      </div>
    </div>
  );
}
