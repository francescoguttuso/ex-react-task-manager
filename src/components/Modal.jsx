import { createPortal } from "react-dom";

function Modal({
  title,
  content,
  show,
  onClose,
  onConfirm,
  confirmText = "Conferma",
}) {
  if (!show) {
    return null;
  }

  return createPortal(
    <div>
      <h2>{title}</h2>
      <p>{content}</p>
      <button onClick={onClose}>Annulla</button>
      <button onClick={onConfirm}>{confirmText}</button>
    </div>,
    document.body,
  );
}

export default Modal;
