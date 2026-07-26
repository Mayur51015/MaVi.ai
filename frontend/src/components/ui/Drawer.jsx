import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export const Drawer = ({ isOpen, onClose, title, children, position = 'right' }) => {
  if (!isOpen) return null;

  const positionStyles = {
    right: 'right-0 top-0 bottom-0 w-80 sm:w-96 border-l',
    left: 'left-0 top-0 bottom-0 w-80 sm:w-96 border-r',
  };

  const initialOffset = position === 'right' ? { x: '100%' } : { x: '-100%' };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden bg-slate-950/70 backdrop-blur-sm" onClick={onClose}>
        <motion.div
          initial={initialOffset}
          animate={{ x: 0 }}
          exit={initialOffset}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className={`fixed bg-[#111827] border-slate-800 shadow-2xl p-6 flex flex-col justify-between overflow-y-auto ${positionStyles[position]}`}
          onClick={(e) => e.stopPropagation()}
        >
          <div>
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
              <h3 className="font-extrabold text-base text-slate-100">{title}</h3>
              <button
                onClick={onClose}
                className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {children}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default Drawer;
