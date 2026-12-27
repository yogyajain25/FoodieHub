import { CheckCircle2, Info, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Toast() {
  const { toasts, dismissToast } = useCart();

  if (toasts.length === 0) return null;

  return (
    <div className="toast-stack" role="status" aria-live="polite">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast-item ${toast.type}`}>
          {toast.type === 'info' ? (
            <Info size={18} color="#F59E0B" />
          ) : (
            <CheckCircle2 size={18} color="#FF6B2C" />
          )}
          <span>{toast.message}</span>
          <button
            type="button"
            className="toast-close"
            aria-label="Close notification"
            onClick={() => dismissToast(toast.id)}
          >
            <X size={16} />
          </button>
        </div>
      ))}
    </div>
  );
}
