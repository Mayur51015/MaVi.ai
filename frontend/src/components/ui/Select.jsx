import React from 'react';
import { ChevronDown } from 'lucide-react';

const Select = ({
  options = [],
  value,
  onChange,
  placeholder = 'Select option...',
  label,
  error,
  className = '',
  disabled = false,
  ariaLabel,
}) => {
  return (
    <div className="w-full space-y-1.5 text-left">
      {label && (
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
          {label}
        </label>
      )}
      <div className="relative">
        <select
          value={value}
          onChange={onChange}
          disabled={disabled}
          aria-label={ariaLabel || label || placeholder}
          className={`w-full appearance-none px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 font-medium text-xs focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 disabled:opacity-50 disabled:cursor-not-allowed transition-colors ${
            error ? 'border-rose-500' : ''
          } ${className}`}
        >
          {placeholder && <option value="" disabled>{placeholder}</option>}
          {options.map((opt) => (
            <option key={opt.value || opt} value={opt.value || opt}>
              {opt.label || opt}
            </option>
          ))}
        </select>
        <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-3 pointer-events-none" />
      </div>
      {error && <p className="text-[11px] text-rose-400 font-semibold">{error}</p>}
    </div>
  );
};

export default Select;
