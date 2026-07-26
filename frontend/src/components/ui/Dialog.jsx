import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export const Dialog = ({ isOpen, onClose, title, description, children, maxWidth = 'max-w-lg' }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 overflow-y-auto"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-labelledby="dialog-title"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className={`bg-slate-900 border border-slate-800 rounded-3xl p-6 ${maxWidth} w-full text-slate-100 shadow-2xl relative my-8`}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={onClose}
            aria-label="Close dialog"
            className="absolute top-5 right-5 p-2 text-slate-400 hover:text-white rounded-xl bg-slate-800/50 hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {(title || description) && (
            <div className="mb-5 space-y-1 text-left">
              {title && <h3 id="dialog-title" className="text-lg font-extrabold text-slate-100">{title}</h3>}
              {description && <p className="text-xs text-slate-400 leading-relaxed">{description}</p>}
            </div>
          )}

          {children}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default Dialog;
