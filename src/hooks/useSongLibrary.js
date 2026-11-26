import { useEffect, useState } from "react";
import axios from "axios";

/**
 * Fetches the song library from public/songs.json via Axios.
 * Exposes loading / error / songs so the UI can render the right state.
 */
export function useSongLibrary() {
  const [songs, setSongs] = useState([]);
  const [status, setStatus] = useState("loading"); // "loading" | "ready" | "error"

  useEffect(() => {
    let cancelled = false;

    axios
      .get("/songs.json")
      .then((res) => {
        if (cancelled) return;
        setSongs(Array.isArray(res.data) ? res.data : []);
        setStatus("ready");
      })
      .catch((err) => {
        if (cancelled) return;
        console.error("Failed to load song library:", err);
        setStatus("error");
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return { songs, status };
}
