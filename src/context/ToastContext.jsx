import { createContext, useContext, useState, useCallback } from 'react';
import PropTypes from 'prop-types';
import { CheckCircle2, XCircle, AlertTriangle, Info, X } from 'lucide-react';

const ToastContext = createContext(null);

const TOAST_STYLES = {
  success: {
    icon: <CheckCircle2 className="w-5 h-5 text-green-500 dark:text-green-400" />,
    bg: 'bg-white dark:bg-gray-800',
    border: 'border-green-200 dark:border-green-900/50',
    progressBg: 'bg-green-500 dark:bg-green-400'
  },
  error: {
    icon: <XCircle className="w-5 h-5 text-red-500 dark:text-red-400" />,
    bg: 'bg-white dark:bg-gray-800',
    border: 'border-red-200 dark:border-red-900/50',
    progressBg: 'bg-red-500 dark:bg-red-400'
  },
  warning: {
    icon: <AlertTriangle className="w-5 h-5 text-yellow-500 dark:text-yellow-400" />,
    bg: 'bg-white dark:bg-gray-800',
    border: 'border-yellow-200 dark:border-yellow-900/50',
    progressBg: 'bg-yellow-500 dark:bg-yellow-400'
  },
  info: {
    icon: <Info className="w-5 h-5 text-blue-500 dark:text-blue-400" />,
    bg: 'bg-white dark:bg-gray-800',
    border: 'border-blue-200 dark:border-blue-900/50',
    progressBg: 'bg-blue-500 dark:bg-blue-400'
  }
};

function ToastItem({ toast, onDismiss }) {
  const style = TOAST_STYLES[toast.type] || TOAST_STYLES.info;

  return (
    <div 
      className={`relative overflow-hidden flex items-start gap-3 p-4 rounded-2xl shadow-lg border ${style.border} ${style.bg} pointer-events-auto transform transition-all duration-300 ease-out translate-y-0 opacity-100 min-w-[300px] max-w-sm`}
      role="alert"
    >
      <div className="shrink-0 mt-0.5">
        {style.icon}
      </div>
      <div className="flex-1 pr-4">
        <p className="text-sm font-semibold text-gray-900 dark:text-white leading-snug">
          {toast.message}
        </p>
      </div>
      <button 
        onClick={() => onDismiss(toast.id)} 
        className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
        aria-label="Close"
      >
        <X className="w-4 h-4" />
      </button>
      
      {/* Progress Bar */}
      <div 
        className={`absolute bottom-0 left-0 h-1 ${style.progressBg}`} 
        style={{ 
          width: '100%',
          animation: `shrink ${toast.duration}ms linear forwards` 
        }} 
      />
    </div>
  );
}

ToastItem.propTypes = {
  toast: PropTypes.shape({
    id:       PropTypes.number.isRequired,
    message:  PropTypes.string.isRequired,
    type:     PropTypes.string.isRequired,
    duration: PropTypes.number.isRequired,
  }).isRequired,
  onDismiss: PropTypes.func.isRequired,
};

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const dismiss = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  const addToast = useCallback((message, type = 'info', duration = 3500) => {
    const id = Date.now() + Math.random();
    setToasts(prev => [...prev, { id, message, type, duration }]);
    setTimeout(() => dismiss(id), duration);
  }, [dismiss]);

  const toast = {
    success: (msg, dur) => addToast(msg, 'success', dur),
    error:   (msg, dur) => addToast(msg, 'error',   dur ?? 4500),
    warning: (msg, dur) => addToast(msg, 'warning', dur),
    info:    (msg, dur) => addToast(msg, 'info',    dur),
  };

  return (
    <ToastContext.Provider value={toast}>
      {children}
      {toasts.length > 0 && (
        <div className="fixed top-20 right-6 z-[100] flex flex-col gap-3 pointer-events-none">
          {toasts.map(t => (
            <ToastItem key={t.id} toast={t} onDismiss={dismiss} />
          ))}
        </div>
      )}

      {/* Progress Bar Keyframe */}
      <style>{`
        @keyframes shrink {
          from { width: 100%; }
          to { width: 0%; }
        }
      `}</style>
    </ToastContext.Provider>
  );
}

ToastProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within a ToastProvider');
  return ctx;
}
