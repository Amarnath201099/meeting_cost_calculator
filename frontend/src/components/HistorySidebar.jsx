import React from 'react';
import { motion } from 'framer-motion';
import { History, X, Calendar, Flame, Layers } from 'lucide-react';
import { CURRENCIES } from '../utils/roiEngine';

export default function HistorySidebar({ isOpen, onClose, historyLogs, currency }) {
  const symbol = CURRENCIES[currency].symbol;
  const multiplier = CURRENCIES[currency].rate;

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'tween', duration: 0.3 }}
      className="fixed right-0 top-0 h-full w-full sm:w-[400px] bg-slate-900 border-l border-slate-800 shadow-2xl z-50 p-5 flex flex-col"
    >
      <div className="flex justify-between items-center border-b border-slate-800 pb-3 mb-4">
        <div className="flex items-center gap-2">
          <History className="w-4 h-4 text-indigo-400" />
          <h2 className="text-md font-bold text-white">Historical Logs</h2>
        </div>
        <button onClick={onClose} className="text-slate-400 hover:text-white cursor-pointer">
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto space-y-3 pr-1 custom-scrollbar">
        {historyLogs.length === 0 ? (
          <div className="text-center text-xs text-slate-500 py-24">
            No saved configurations discovered in system cluster.
          </div>
        ) : (
          historyLogs.map((log) => {
            const displayCost = (log.totalCostInINR * multiplier).toFixed(2);
            
            // Map dynamic badge accenting colors
            const badgeColor = log.recommendationStatus === 'HIGH ROI' ? 'bg-emerald-950/40 text-emerald-400 border-emerald-800/30' :
                               log.recommendationStatus === 'CONDITIONAL' ? 'bg-amber-950/40 text-amber-400 border-amber-800/30' :
                               'bg-rose-950/40 text-rose-400 border-rose-800/30';

            return (
              <div key={log._id} className="bg-slate-950/60 border border-slate-800/80 p-3 rounded-xl flex flex-col gap-2">
                <div className="flex justify-between items-start gap-2">
                  <span className="text-xs font-semibold text-slate-200 line-clamp-2 leading-snug">
                    {log.agenda}
                  </span>
                  <span className="text-sm font-black text-white shrink-0">
                    {symbol}{displayCost}
                  </span>
                </div>
                
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] text-slate-400 border-t border-slate-900 pt-2 mt-1">
                  <span className="flex items-center gap-1"><Flame className="w-3 h-3 text-slate-500" /> {log.durationMinutes} mins</span>
                  <span className="flex items-center gap-1"><Layers className="w-3 h-3 text-slate-500" /> {log.attendeeCount} ppx</span>
                  <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider border ${badgeColor}`}>
                    {log.recommendationStatus}
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </motion.div>
  );
}