import PlaylistCard from "./PlaylistCard";
import Button from "./Button";

/**
 * Middle panel: list of all playlists plus a "New Playlist" button.
 * Duration lookup is passed in as a function so this component doesn't
 * need to know how songs are stored.
 */
export default function PlaylistSidebar({
  playlists,
  activePlaylistId,
  onSelect,
  onCreate,
  onRename,
  onDelete,
  getPlaylistDuration,
}) {
  return (
    <section className="flex flex-col h-full min-h-0">
      <div className="px-4 pt-4 pb-3 border-b border-zinc-800 shrink-0 flex items-center justify-between gap-2">
        <h2 className="text-sm font-semibold text-zinc-100">Playlists</h2>
        <Button size="sm" variant="primary" onClick={onCreate}>
          + New
        </Button>
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto thin-scroll p-3 flex flex-col gap-2">
        {playlists.length === 0 && (
          <div className="flex flex-col items-center justify-center gap-1 py-12 text-center px-3">
            <p className="text-sm text-zinc-300 font-medium">No playlists yet</p>
            <p className="text-xs text-zinc-500">Create one to start adding songs.</p>
          </div>
        )}

        {playlists.map((playlist) => (
          <PlaylistCard
            key={playlist.id}
            playlist={playlist}
            totalDuration={getPlaylistDuration(playlist)}
            isActive={playlist.id === activePlaylistId}
            onSelect={() => onSelect(playlist.id)}
            onRename={() => onRename(playlist)}
            onDelete={() => onDelete(playlist)}
          />
        ))}
      </div>
    </section>
  );
}
