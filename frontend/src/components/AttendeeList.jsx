import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Users } from 'lucide-react';
import { CURRENCIES } from '../utils/roiEngine';

export default function AttendeeList({ attendees, onRemoveAttendee, currency }) {
  const currentSymbol = CURRENCIES[currency].symbol;
  const currentRateMultiplier = CURRENCIES[currency].rate;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col h-[320px]">
      <div className="flex items-center gap-2 mb-3 border-b border-slate-800 pb-2">
        <Users className="w-4 h-4 text-indigo-400" />
        <h3 className="text-sm font-semibold text-slate-300">Active Roster ({attendees.length})</h3>
      </div>

      <div className="flex-1 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
        <AnimatePresence initial={false}>
          {attendees.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center text-xs text-slate-500 py-12"
            >
              No attendees added yet. Build your team above.
            </motion.div>
          ) : (
            attendees.map((person) => {
              const convertedRate = person.rateInINR * currentRateMultiplier;
              return (
                <motion.div
                  key={person.id}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ type: 'spring', damping: 20, stiffness: 300 }}
                  className="flex items-center justify-between bg-slate-800/60 border border-slate-800 hover:border-slate-700 px-3 py-2 rounded-lg group"
                >
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-slate-200">{person.name}</span>
                    <span className="text-xs text-slate-400">
                      {currentSymbol}
                      {convertedRate.toFixed(2)} / hr
                    </span>
                  </div>
                  <button
                    onClick={() => onRemoveAttendee(person.id)}
                    className="text-slate-500 hover:text-rose-400 transition-colors p-1 rounded-md opacity-0 group-hover:opacity-100 focus:opacity-100 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </motion.div>
              );
            })
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}