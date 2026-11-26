import Modal from "./Modal";
import Button from "./Button";

/**
 * Confirmation dialog used before deleting a playlist, per the
 * assignment's "delete (with confirmation)" requirement.
 */
export default function ConfirmDeleteModal({ open, playlistName, onCancel, onConfirm }) {
  return (
    <Modal open={open} onClose={onCancel} title="Delete playlist?">
      <p className="text-sm text-zinc-400">
        This will permanently delete{" "}
        <span className="text-zinc-200 font-medium">{playlistName}</span>. This
        can't be undone.
      </p>
      <div className="flex justify-end gap-2 mt-4">
        <Button variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button variant="danger" onClick={onConfirm}>
          Delete
        </Button>
      </div>
    </Modal>
  );
}
