import { useEffect, useState } from "react";
import Modal from "./Modal";
import Input from "./Input";
import Button from "./Button";

/**
 * Shared modal for both "create playlist" and "rename playlist" — the
 * only difference is the initial value and submit label, passed in by
 * the caller.
 */
export default function PlaylistFormModal({
  open,
  mode, // "create" | "rename"
  initialName = "",
  onClose,
  onSubmit,
}) {
  const [name, setName] = useState(initialName);
  const [error, setError] = useState("");

  useEffect(() => {
    if (open) {
      setName(initialName);
      setError("");
    }
  }, [open, initialName]);

  function handleSubmit(e) {
    e.preventDefault();
    const result = onSubmit(name);
    if (!result?.ok) {
      setError(result?.error ?? "Something went wrong.");
    }
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={mode === "create" ? "New Playlist" : "Rename Playlist"}
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <Input
          label="Playlist name"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (error) setError("");
          }}
          error={error}
          autoFocus
          placeholder="e.g. Road Trip Mix"
        />
        <div className="flex justify-end gap-2 mt-1">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            {mode === "create" ? "Create" : "Save"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
