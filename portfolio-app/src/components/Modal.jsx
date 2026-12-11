import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import './Modal.css';

/** Centred dialog on <dialog>: native focus trap, Escape to close, inert background. */
export function Modal({ open, title, onClose, children }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className="modal"
      aria-label={title}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="modal-inner">
        <div className="modal-head">
          <p className="modal-title">{title}</p>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            <X size={20} />
          </button>
        </div>
        {open && children}
      </div>
    </dialog>
  );
}

export default Modal;
