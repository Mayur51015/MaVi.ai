import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const Dropdown = ({ trigger, children, align = 'right' }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const alignmentClass = align === 'left' ? 'left-0' : 'right-0';

  return (
    <div className="relative inline-block text-left" ref={ref}>
      <div onClick={() => setOpen(!open)}>{trigger}</div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -5 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -5 }}
            transition={{ duration: 0.15 }}
            className={`absolute ${alignmentClass} mt-2 w-56 rounded-2xl bg-[#111827] border border-slate-800 shadow-2xl p-2 z-50 text-xs space-y-1`}
          >
            {React.Children.map(children, (child) =>
              React.cloneElement(child, {
                onClick: (e) => {
                  if (child.props.onClick) child.props.onClick(e);
                  setOpen(false);
                },
              })
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const DropdownItem = ({ children, icon: Icon, danger = false, onClick, className = '' }) => (
  <button
    type="button"
    onClick={onClick}
    className={`w-full text-left px-3 py-2 rounded-xl flex items-center gap-2.5 font-medium transition-colors ${
      danger
        ? 'text-rose-400 hover:bg-rose-500/10'
        : 'text-slate-300 hover:bg-slate-800/80 hover:text-slate-100'
    } ${className}`}
  >
    {Icon && <Icon className={`w-4 h-4 shrink-0 ${danger ? 'text-rose-400' : 'text-slate-400'}`} />}
    <span className="truncate">{children}</span>
  </button>
);

export default Dropdown;
