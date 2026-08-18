'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Info, X } from 'lucide-react';

export default function ConfirmDialog({
  isOpen,
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  isDanger = false,
  onConfirm,
  onClose,
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-xs"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: 'spring', duration: 0.3 }}
            className="relative w-full max-w-md overflow-hidden rounded-2xl bg-paper shadow-2xl z-10 border border-border"
          >
            {/* Header indicator stripe */}
            <div className={`h-1.5 w-full ${isDanger ? 'bg-error-500' : 'bg-circuit-500'}`} />

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-ink-400 hover:text-ink-950 transition-colors"
            >
              <X className="h-4.5 w-4.5" />
            </button>

            <div className="p-6">
              {/* Icon & Title Row */}
              <div className="flex items-start gap-4">
                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                  isDanger ? 'bg-error-50 text-error-500' : 'bg-circuit-50 text-circuit-500'
                }`}>
                  {isDanger ? (
                    <AlertTriangle className="h-5 w-5" />
                  ) : (
                    <Info className="h-5 w-5" />
                  )}
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-ink-900 leading-6">
                    {title}
                  </h3>
                  <p className="mt-2 text-xs text-ink-500 leading-relaxed whitespace-pre-wrap">
                    {message}
                  </p>
                </div>
              </div>

              {/* Actions Button Row */}
              <div className="mt-6 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-xs font-semibold rounded-xl text-ink-700 hover:bg-surface border border-border transition-colors"
                >
                  {cancelText}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onConfirm();
                    onClose();
                  }}
                  className={`px-4 py-2 text-xs font-semibold rounded-xl text-white shadow-sm transition-all duration-200 hover:-translate-y-px active:translate-y-0 ${
                    isDanger 
                      ? 'bg-error-500 hover:bg-error-600 hover:shadow-error-500/20' 
                      : 'bg-circuit-500 hover:bg-circuit-600 hover:shadow-circuit-500/20'
                  }`}
                >
                  {confirmText}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
