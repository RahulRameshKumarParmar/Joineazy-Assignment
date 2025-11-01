import { useEffect, useRef, useState } from 'react';

interface ConfirmModalProps {
  open: boolean;
  title?: string;
  message?: string;
  confirmText?: string;
  cancelText?: string;
  onClose?: () => void;
  onConfirm?: () => void;
  requireCheckbox?: boolean;
  checkboxLabel?: string;
}

export default function ConfirmModal({
  open,
  title = 'Confirm action',
  message = 'Are you sure?',
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  onClose,
  onConfirm,
  requireCheckbox = true,
  checkboxLabel = 'I confirm I have uploaded my work to the provided Drive link.',
}: ConfirmModalProps) {
  const [checked, setChecked] = useState(false);
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (open) setChecked(false);
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 p-4">
      <div className="card w-full max-w-md overflow-hidden p-0">
        <div className="p-4 border-b border-slate-200 flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 105.657 18.09l3.626.905a1 1 0 001.213-1.213l-.905-3.626A10 10 0 0012 2z"/></svg>
          </div>
          <h3 className="text-lg font-semibold">{title}</h3>
        </div>

        <div className="p-4 space-y-4">
          <p className="text-sm text-slate-600">{message}</p>
          {requireCheckbox && (
            <label className="flex items-start gap-2 text-sm text-slate-700">
              <input type="checkbox" className="mt-0.5 accent-indigo-600" checked={checked} onChange={(e) => setChecked(e.target.checked)} />
              <span>{checkboxLabel}</span>
            </label>
          )}
        </div>

        <div className="p-4 border-t border-slate-200 flex items-center justify-end gap-2">
          <button ref={closeRef} onClick={onClose} className="btn-muted">{cancelText}</button>
          <button disabled={requireCheckbox && !checked} onClick={() => { onConfirm?.(); onClose?.(); }} className="btn-primary disabled:!bg-indigo-400">
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}