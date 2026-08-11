import Modal from './Modal';

export default function ConfirmDeleteModal({ itemLabel, onCancel, onConfirm, isDeleting }) {
  return (
    <Modal
      title="Delete this record?"
      onClose={onCancel}
      actions={
        <>
          <button className="btn btn-secondary" onClick={onCancel} disabled={isDeleting}>
            Cancel
          </button>
          <button className="btn btn-danger" onClick={onConfirm} disabled={isDeleting}>
            {isDeleting ? 'Deleting…' : 'Delete'}
          </button>
        </>
      }
    >
      <p>
        Are you sure you want to delete <strong>{itemLabel}</strong>? This action cannot be undone.
      </p>
    </Modal>
  );
}
