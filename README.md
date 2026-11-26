# Music Playlist Manager

A small front-end-only music playlist manager built with React, Tailwind CSS,
and Axios. No backend — the song catalog comes from a static JSON file and
playlists are persisted in the browser's `localStorage`.

## Features

- **Song library** — title, artist, genre, and duration (`mm:ss`), with
  live search (title/artist) and a genre filter.
- **Playlists** — create, rename, and delete (with a confirmation dialog).
  Names are required and must be unique (case-insensitive).
- **Add / remove songs** — add any library song to the active playlist; a
  song already in the playlist shows "Added" and can't be added twice.
- **Reorder songs** — up/down buttons (works everywhere, incl. touch) and
  native HTML5 drag-and-drop (desktop).
- **Playlist details** — song count and total duration, e.g. "8 songs · 32 min".
- **Now Playing bar** — Play/Pause, Next, Previous, with a simulated
  progress bar that auto-advances through the active playlist. No real
  audio is wired up, per the brief.
- **Responsive** — tested at 375px (mobile), 768px (tablet) and 1440px
  (desktop); no horizontal scroll at any width.
- **UI states** — loading, "no results" (search/filter), and empty
  playlist states are all handled explicitly.

## Tech stack

- React 19 + Vite
- Tailwind CSS v4 (via `@tailwindcss/vite`)
- Axios (fetches `public/songs.json`)
- Browser `localStorage` (playlist persistence)

## Getting started

```bash
npm install
npm run dev       # starts the dev server (usually http://localhost:5173)
```

Other scripts:

```bash
npm run build     # production build → dist/
npm run preview   # serve the production build locally
```

## Project structure

```
public/
  songs.json            sample song catalog (14 songs, 4 genres)
src/
  components/
    Button.jsx           shared button (variants: primary/secondary/danger/ghost)
    Input.jsx             shared text input w/ label + error state
    Modal.jsx              generic modal shell (Escape + backdrop to close)
    SongRow.jsx            one song row; used in both Library and Playlist views
    PlaylistCard.jsx       one playlist entry in the sidebar list
    PlaylistFormModal.jsx  create/rename playlist form (shared modal)
    ConfirmDeleteModal.jsx delete-playlist confirmation
    PlayerBar.jsx           "Now Playing" bar
    LibraryPanel.jsx        song library: search + genre filter + list
    PlaylistSidebar.jsx     list of playlists + "New Playlist"
    PlaylistDetail.jsx      active playlist's song list + reorder/remove
  hooks/
    useSongLibrary.js    fetches songs.json via Axios, exposes loading/error/ready
    usePlaylists.js      all playlist state + localStorage persistence
    usePlayer.js         Now Playing bar state machine (no real audio)
  utils/
    format.js            mm:ss formatting, playlist summary string, id generator
    storage.js           localStorage read/write helpers
  App.jsx                wires everything together
```

## Assumptions made

- "Reorder songs" was implemented with **both** up/down buttons and
  drag-and-drop, since the brief allows either — this covers touch devices
  where drag-and-drop is awkward, and gives a nicer desktop experience too.
- A song can belong to multiple playlists; the "can't be added twice" rule
  only applies *within* a single playlist.
- Playlist name uniqueness is checked case-insensitively, with leading/
  trailing whitespace trimmed (so "Chill" and "  chill " are treated as the
  same name).
- "Now Playing" has no real audio (as stated in the brief). To still make
  Play/Pause/Next/Previous feel functional, the player simulates elapsed
  time with a 1-second interval and auto-advances to the next track when
  a song's duration is reached.
- Deleting a playlist that is currently selected clears the selection and
  stops anything simulated-playing from it.
- Song data lives only in `public/songs.json` (fetched once on load);
  playlists store song **ids**, not copies of song data, so they always
  reflect the current catalog.

## What I'd improve with more time

- Real audio playback (e.g. with the Web Audio API or `<audio>` tags and
  actual royalty-free sample files) instead of the simulated timer.
- Keyboard-accessible drag-and-drop reordering (currently mouse/touch via
  buttons, or mouse-only via HTML5 DnD).
- Debounce the search input for a smoother feel on large libraries.
- Allow a song to be added to a playlist directly from inside the playlist
  panel (e.g. a "+ Add songs" button that opens a picker), instead of only
  from the library panel.
- Extract a small toast/notification system instead of inline modal error
  text for things like "name already exists".
- Unit tests for the `usePlaylists` and `usePlayer` hooks (reorder edge
  cases, duplicate prevention, auto-advance at playlist end).
- Persist which playlist is "active" and the current player state across
  refreshes (currently only the playlists themselves survive a reload).

## Deployment

The app is fully static after `npm run build` (output in `dist/`), so it
deploys as-is to Vercel, Netlify, GitHub Pages, or any static host.
