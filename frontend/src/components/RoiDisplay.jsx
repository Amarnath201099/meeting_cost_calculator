import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, CheckCircle, ShieldAlert, HelpCircle } from 'lucide-react';

export default function RoiDisplay({ evaluation }) {
  const { status, color, message } = evaluation;

  const getIcon = () => {
    switch (status) {
      case 'HIGH ROI': return <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />;
      case 'CONDITIONAL': return <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />;
      case 'CRITICAL FAILURE': return <ShieldAlert className="w-5 h-5 text-rose-400 shrink-0" />;
      default: return <HelpCircle className="w-5 h-5 text-slate-500 shrink-0" />;
    }
  };

  return (
    <div className={`border rounded-xl p-4 transition-all duration-300 ${color}`}>
      <div className="flex items-start gap-3">
        {getIcon()}
        <div className="flex flex-col gap-1">
          <span className="text-xs font-bold tracking-wider uppercase opacity-80">
            Engine Recommendation Engine [{status}]
          </span>
          <p className="text-sm font-medium leading-relaxed">
            {message}
          </p>
        </div>
      </div>
    </div>
  );
}