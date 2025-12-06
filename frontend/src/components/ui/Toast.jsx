import { useEffect } from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';

const typeStyles = {
  success:
    'bg-emerald-100 border-emerald-200 text-emerald-800 dark:bg-emerald-900/40 dark:border-emerald-800 dark:text-emerald-100',
  error:
    'bg-rose-100 border-rose-200 text-rose-800 dark:bg-rose-900/40 dark:border-rose-800 dark:text-rose-100',
  info:
    'bg-indigo-100 border-indigo-200 text-indigo-800 dark:bg-indigo-900/40 dark:border-indigo-800 dark:text-indigo-100',
};

const Toast = ({ id, type = 'info', message, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => onClose(id), 3000);
    return () => clearTimeout(timer);
  }, [id, onClose]);

  return (
    <div
      className={`flex min-w-[280px] items-start gap-3 rounded-lg border px-4 py-3 shadow-lg transition-opacity ${typeStyles[type]}`}
    >
      <div className="flex-1 text-sm">{message}</div>
      <button
        type="button"
        onClick={() => onClose(id)}
        className="text-slate-500 hover:text-slate-700"
        aria-label="Close"
      >
        <XMarkIcon className="h-4 w-4" />
      </button>
    </div>
  );
};

export default Toast;
