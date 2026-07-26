import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const RightPanelCard = ({
  title,
  actionText,
  onAction,
  children,
  defaultOpen = true,
  className = '',
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className={`p-4 rounded-2xl bg-[#0F1524] border border-[#1E283D] space-y-3 ${className}`}>
      <div className="flex items-center justify-between">
        <h3 className="font-extrabold text-sm text-white flex items-center gap-2">
          {title}
        </h3>
        <div className="flex items-center gap-2">
          {actionText && (
            <button
              onClick={onAction}
              className="text-xs font-bold text-indigo-400 hover:text-indigo-300 transition-colors"
            >
              {actionText}
            </button>
          )}
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle card expand"
            className="text-slate-400 hover:text-white transition-colors"
          >
            {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {isOpen && <div>{children}</div>}
    </div>
  );
};

export default RightPanelCard;
