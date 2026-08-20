import React from 'react';
import { useApp } from '../../context/AppContext';
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-md w-full pointer-events-none">
      {toasts.map((toast) => {
        const icons = {
          success: <CheckCircle2 size={18} className="text-emerald-400 flex-shrink-0" />,
          error: <AlertCircle size={18} className="text-rose-400 flex-shrink-0" />,
          warning: <AlertTriangle size={18} className="text-amber-400 flex-shrink-0" />,
          info: <Info size={18} className="text-indigo-400 flex-shrink-0" />,
        };

        const borderColors = {
          success: 'border-emerald-800 bg-slate-900 text-white shadow-lg shadow-emerald-950/30',
          error: 'border-rose-800 bg-slate-900 text-white shadow-lg shadow-rose-950/30',
          warning: 'border-amber-800 bg-slate-900 text-white shadow-lg shadow-amber-950/30',
          info: 'border-indigo-800 bg-slate-900 text-white shadow-lg shadow-indigo-950/30',
        };

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-start gap-3 p-4 rounded-xl border shadow-xl transition-all transform translate-y-0 ${borderColors[toast.type]}`}
          >
            {icons[toast.type]}
            <div className="flex-1 min-w-0">
              <h5 className="text-xs font-bold uppercase tracking-wider text-slate-200">{toast.title}</h5>
              <p className="text-xs text-slate-400 mt-0.5">{toast.message}</p>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-slate-400 hover:text-white p-1 rounded-md"
            >
              <X size={14} />
            </button>
          </div>
        );
      })}
    </div>
  );
};
