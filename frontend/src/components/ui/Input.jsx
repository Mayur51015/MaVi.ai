import React from 'react';
import { X } from 'lucide-react';

const Input = ({
  value,
  onChange,
  onClear,
  placeholder = '',
  type = 'text',
  icon: Icon,
  error,
  label,
  className = '',
  inputClassName = '',
  disabled = false,
  shortcut,
  ...props
}) => {
  return (
    <div className={`space-y-1.5 ${className}`}>
      {label && (
        <label className="block text-xs font-semibold text-slate-300">
          {label}
        </label>
      )}

      <div className="relative flex items-center">
        {Icon && (
          <Icon className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none shrink-0" />
        )}

        <input
          type={type}
          value={value}
          onChange={onChange}
          disabled={disabled}
          placeholder={placeholder}
          className={`w-full py-2 rounded-xl bg-slate-900/90 border text-slate-100 text-xs focus:outline-none focus:ring-2 transition-all ${
            Icon ? 'pl-9' : 'pl-3.5'
          } ${value && onClear ? 'pr-9' : shortcut ? 'pr-12' : 'pr-3.5'} ${
            error
              ? 'border-rose-500/60 focus:ring-rose-500/50'
              : 'border-slate-800 focus:border-purple-500/60 focus:ring-purple-500/40'
          } ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${inputClassName}`}
          {...props}
        />

        {shortcut && !value && (
          <kbd className="absolute right-3 px-1.5 py-0.5 rounded bg-slate-800 text-[10px] font-mono text-slate-400 border border-slate-700/60">
            {shortcut}
          </kbd>
        )}

        {value && onClear && (
          <button
            type="button"
            onClick={onClear}
            className="absolute right-2.5 p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {error && (
        <p className="text-[11px] font-medium text-rose-400">{error}</p>
      )}
    </div>
  );
};

export default Input;
