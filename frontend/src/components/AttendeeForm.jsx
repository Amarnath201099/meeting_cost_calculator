import React, { useState } from 'react';
import { UserPlus } from 'lucide-react';
import { CURRENCIES } from '../utils/roiEngine';

export default function AttendeeForm({ onAddAttendee, currency }) {
  const [name, setName] = useState('');
  const [rate, setRate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Edge case checks
    if (!name.trim()) return;
    const parsedRate = parseFloat(rate);
    if (isNaN(parsedRate) || parsedRate <= 0) return;

    // Convert local input rate back to normalized INR values for state management
    const rateInINR = parsedRate / CURRENCIES[currency].rate;

    onAddAttendee({
      id: crypto.randomUUID(),
      name: name.trim(),
      rateInINR
    });

    setName('');
    setRate('');
  };

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-900 p-4 border border-slate-800 rounded-xl">
      <input
        type="text"
        placeholder="Employee Name / Role"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
        required
      />
      <div className="relative">
        <span className="absolute left-3 top-2.5 text-sm text-slate-500">
          {CURRENCIES[currency].symbol}
        </span>
        <input
          type="number"
          min="0.01"
          step="any"
          placeholder="Hourly Rate"
          value={rate}
          onChange={(e) => setRate(e.target.value)}
          className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-8 pr-3 py-2 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
          required
        />
      </div>
      <button
        type="submit"
        className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 transition-colors text-white font-medium text-sm rounded-lg py-2 cursor-pointer"
      >
        <UserPlus className="w-4 h-4" /> Add Attendee
      </button>
    </form>
  );
}