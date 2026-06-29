export default function ConfirmDelete({ isOpen, user, onCancel, onConfirm }) {
  if (!isOpen || !user) return null;

  return (
    <div className="popover-backdrop" onClick={onCancel}>
      <div className="modal modal--small" onClick={(e) => e.stopPropagation()}>
        <h3>Delete user?</h3>
        <p>
          This will permanently remove <strong>{user.firstName} {user.lastName}</strong> from the
          list. This action can't be undone.
        </p>
        <div className="popover__actions">
          <button className="btn btn--ghost" onClick={onCancel}>
            Cancel
          </button>
          <button className="btn btn--danger" onClick={() => onConfirm(user.id)}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
