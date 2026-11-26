import { useEffect, useRef, useState } from "react";

/**
 * Drives the Now Playing bar. Takes the ordered list of songs in the
 * currently active playlist and walks an index through it. No real audio
 * — "playing" just ticks a fake elapsed-seconds counter once a second so
 * the progress bar has something to show, and auto-advances to the next
 * song when it "finishes".
 */
export function usePlayer(songs) {
  const [currentIndex, setCurrentIndex] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const intervalRef = useRef(null);

  const currentSong =
    currentIndex !== null && songs[currentIndex] ? songs[currentIndex] : null;

  // Reset the queue if the active playlist changes under us (e.g. switching
  // playlists, or removing the currently-playing song) so we never point
  // at a stale/out-of-range index.
  useEffect(() => {
    if (currentIndex !== null && !songs[currentIndex]) {
      setCurrentIndex(null);
      setIsPlaying(false);
      setElapsed(0);
    }
  }, [songs, currentIndex]);

  useEffect(() => {
    clearInterval(intervalRef.current);
    if (isPlaying && currentSong) {
      intervalRef.current = setInterval(() => {
        setElapsed((prev) => {
          if (prev + 1 >= currentSong.duration) {
            goNext();
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(intervalRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPlaying, currentIndex, currentSong?.duration]);

  function playSongAt(index) {
    setCurrentIndex(index);
    setElapsed(0);
    setIsPlaying(true);
  }

  function togglePlay() {
    if (currentIndex === null && songs.length > 0) {
      playSongAt(0);
      return;
    }
    setIsPlaying((prev) => !prev);
  }

  function goNext() {
    if (currentIndex === null) return;
    const nextIndex = currentIndex + 1;
    if (nextIndex < songs.length) {
      playSongAt(nextIndex);
    } else {
      setIsPlaying(false);
      setElapsed(0);
    }
  }

  function goPrevious() {
    if (currentIndex === null) return;
    const prevIndex = currentIndex - 1;
    if (prevIndex >= 0) {
      playSongAt(prevIndex);
    } else {
      setElapsed(0);
    }
  }

  return {
    currentSong,
    currentIndex,
    isPlaying,
    elapsed,
    playSongAt,
    togglePlay,
    goNext,
    goPrevious,
    hasNext: currentIndex !== null && currentIndex < songs.length - 1,
    hasPrevious: currentIndex !== null && currentIndex > 0,
  };
}
