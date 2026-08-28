'use client';

import React from 'react';
import { useAppState } from '@/context/StateContext';
import { CheckCircle2, AlertCircle, Info, XCircle, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export function ToastContainer() {
  const { toasts, removeToast } = useAppState();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-md w-full pointer-events-none">
      {toasts.map((toast) => {
        const icons = {
          success: <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />,
          warning: <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />,
          error: <XCircle className="w-5 h-5 text-rose-600 shrink-0" />,
          info: <Info className="w-5 h-5 text-blue-600 shrink-0" />
        };

        const borders = {
          success: "border-emerald-200 bg-emerald-50/90 text-emerald-950",
          warning: "border-amber-200 bg-amber-50/90 text-amber-950",
          error: "border-rose-200 bg-rose-50/90 text-rose-950",
          info: "border-blue-200 bg-blue-50/90 text-blue-950"
        };

        return (
          <div
            key={toast.id}
            className={cn(
              "pointer-events-auto flex items-start gap-3 p-4 rounded-xl border shadow-xl backdrop-blur-md transition-all animate-in slide-in-from-bottom-5 duration-200",
              borders[toast.type]
            )}
          >
            {icons[toast.type]}
            <div className="flex-1 text-xs">
              <h4 className="font-bold text-sm leading-none mb-1">{toast.title}</h4>
              <p className="opacity-90 leading-relaxed">{toast.description}</p>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="p-1 text-slate-400 hover:text-slate-700 rounded-md transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
