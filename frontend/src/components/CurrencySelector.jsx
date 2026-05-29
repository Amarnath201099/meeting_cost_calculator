import React from 'react';
import { CURRENCIES } from '../utils/roiEngine';
import { Globe } from 'lucide-react';

export default function CurrencySelector({ currentCurrency, onCurrencyChange }) {
  return (
    <div className="flex items-center gap-2 bg-slate-800 border border-slate-700 px-3 py-1.5 rounded-lg">
      <Globe className="w-4 h-4 text-slate-400" />
      <select
        value={currentCurrency}
        onChange={(e) => onCurrencyChange(e.target.value)}
        className="bg-transparent text-sm font-medium text-slate-200 outline-none cursor-pointer"
      >
        {Object.keys(CURRENCIES).map((code) => (
          <option key={code} value={code} className="bg-slate-800 text-slate-200">
            {CURRENCIES[code].label}
          </option>
        ))}
      </select>
    </div>
  );
}