import Modal from "./Modal";
import Button from "./Button";

function ConfirmDialog({
  isOpen,
  title = "Confirm",
  message,
  onConfirm,
  onCancel,
}) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onCancel}
      title={title}
    >
      <p className="mb-6">
        {message}
      </p>

      <div className="flex justify-end gap-3">

        <Button
          onClick={onCancel}
          className="bg-gray-500 hover:bg-gray-600"
        >
          Cancel
        </Button>

        <Button
          onClick={onConfirm}
          className="bg-red-600 hover:bg-red-700"
        >
          Delete
        </Button>

      </div>

    </Modal>
  );
}

export default ConfirmDialog;