import React, { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, Wallet2, LogOut, UserCheck } from 'lucide-react';
import { CURRENCIES, calculateROI } from './utils/roiEngine';
import { meetingApi } from './api/meetingApi';
import { useAuth } from './hooks/useAuth';

import CurrencySelector from './components/CurrencySelector';
import AttendeeForm from './components/AttendeeForm';
import AttendeeList from './components/AttendeeList';
import RoiDisplay from './components/RoiDisplay';
import HistorySidebar from './components/HistorySidebar';
import LoginView from './components/LoginView';

import "./App.css";

export default function App() {
  const { user, loading, error: authError, login, register, logout, setError: setAuthError } = useAuth();

  const [currency, setCurrency] = useState('INR');
  const [duration, setDuration] = useState(30);
  const [agenda, setAgenda] = useState('');
  const [attendees, setAttendees] = useState([]);

  const [historyLogs, setHistoryLogs] = useState([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Sync historical database logs relative to current authentication profile
  const fetchHistory = async () => {
    if (!user) return;
    try {
      const data = await meetingApi.fetchHistory();
      setHistoryLogs(data);
    } catch (err) {
      console.error('Database connection dropped. Using state defaults.', err);
    }
  };

  useEffect(() => {
    if (user) fetchHistory();
  }, [user]);

  // Calculations
  const totalCostInINR = useMemo(() => {
    const totalHourlyINR = attendees.reduce((sum, current) => sum + current.rateInINR, 0);
    return totalHourlyINR * (Math.max(0, duration) / 60);
  }, [attendees, duration]);

  const formattedDisplayCost = useMemo(() => {
    return (totalCostInINR * CURRENCIES[currency].rate).toFixed(2);
  }, [totalCostInINR, currency]);

  const roiEvaluation = useMemo(() => {
    return calculateROI(agenda, totalCostInINR, Math.max(1, duration));
  }, [agenda, totalCostInINR, duration]);

  const handleAddAttendee = (newAttendee) => setAttendees((prev) => [...prev, newAttendee]);
  const handleRemoveAttendee = (id) => setAttendees((prev) => prev.filter((a) => a.id !== id));

  const handleSaveSession = async () => {
    if (!agenda.trim() || attendees.length === 0) return;
    setIsSaving(true);
    try {
      await meetingApi.saveMeeting({
        agenda: agenda,
        durationMinutes: duration,
        totalCostInINR: totalCostInINR,
        attendeeCount: attendees.length,
        recommendationStatus: roiEvaluation.status === 'NEUTRAL' ? 'CONDITIONAL' : roiEvaluation.status
      });
      await fetchHistory();
    } catch (err) {
      console.error('Failed to log calculation snapshot', err);
    } finally {
      setIsSaving(false);
    }
  };

  // Guard routing loading shell
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-xs text-slate-500 tracking-widest uppercase">
        Initializing Security Environment...
      </div>
    );
  }

  // Enforce structural authorization barrier view
  if (!user) {
    return (
      <LoginView 
        onLogin={login} 
        onRegister={register} 
        authError={authError} 
        clearError={setAuthError} 
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 p-4 md:p-8 flex flex-col items-center">
      {/* Dashboard Top Navigation Control Panel */}
      <header className="w-full max-w-5xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 border-b border-slate-800 pb-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">⏰ Meeting Cost & ROI Validator</h1>
          <div className="flex items-center gap-2 mt-1 text-xs text-slate-400">
            <UserCheck className="w-3.5 h-3.5 text-emerald-500" />
            <span>Operator: <strong className="text-slate-200">{user.name}</strong></span>
          </div>
        </div>
        <div className="flex items-center gap-3 self-end sm:self-auto">
          <CurrencySelector currentCurrency={currency} onCurrencyChange={setCurrency} />
          <button
            onClick={logout}
            className="flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-rose-400 border border-slate-800 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" /> Leave
          </button>
        </div>
      </header>

      <main className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Workspace Inputs Column */}
        <div className="lg:col-span-2 flex flex-col gap-5">
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-400 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-indigo-400" /> Meeting Duration (Minutes)
              </label>
              <input
                type="number"
                min="1"
                value={duration}
                onChange={(e) => setDuration(Math.max(1, parseInt(e.target.value) || 0))}
                className="bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-sm text-slate-200 outline-none focus:border-indigo-500"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-400">Strategic Meeting Agenda</label>
              <input
                type="text"
                placeholder="e.g., Daily catch up sync vs Urgent production blocker strategy"
                value={agenda}
                onChange={(e) => setAgenda(e.target.value)}
                className="bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-sm text-slate-200 outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <AttendeeForm onAddAttendee={handleAddAttendee} currency={currency} />
            <AttendeeList attendees={attendees} onRemoveAttendee={handleRemoveAttendee} currency={currency} />
          </div>
        </div>

        {/* Dynamic Metric Readouts Sidebar */}
        <div className="flex flex-col gap-5">
          <div className="bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 rounded-2xl p-6 flex flex-col items-center justify-center relative overflow-hidden min-h-[180px]">
            <Wallet2 className="absolute top-4 right-4 w-5 h-5 text-slate-700" />
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Total Scheduled Cost</span>
            <motion.h2 
              key={formattedDisplayCost}
              initial={{ scale: 0.95, opacity: 0.8 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-4xl font-extrabold text-white tracking-tight"
            >
              {CURRENCIES[currency].symbol}{formattedDisplayCost}
            </motion.h2>
            <span className="text-[10px] text-slate-500 mt-2 text-center">Recalculating live based on attendee burn parameters</span>
          </div>

          <RoiDisplay evaluation={roiEvaluation} />

          <button
            onClick={handleSaveSession}
            disabled={isSaving || attendees.length === 0 || !agenda.trim()}
            className="w-full mt-3 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors text-slate-200 text-xs font-bold py-2 rounded-xl border border-slate-700 cursor-pointer"
          >
            {isSaving ? 'Archiving Session...' : '📁 Save Meeting Configuration'}
          </button>

          <button
            onClick={() => setIsSidebarOpen(true)}
            className="w-full mt-2 bg-indigo-600/10 hover:bg-indigo-600/20 text-indigo-400 text-xs font-bold py-2 rounded-xl border border-indigo-500/20 transition-colors cursor-pointer"
          >
            📜 Review Past Sessions
          </button>
        </div>

        <HistorySidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} historyLogs={historyLogs} currency={currency} />
      </main>
    </div>
  );
}