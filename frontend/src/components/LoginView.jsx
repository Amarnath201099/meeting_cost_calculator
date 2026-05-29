import React, { useState } from 'react';
import { Lock, Mail, User, ShieldAlert } from 'lucide-react';

export default function LoginView({ onLogin, onRegister, authError, clearError }) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isSignUp) {
        await onRegister(name, email, password);
      } else {
        await onLogin(email, password);
      }
    } catch (err) {
      // Caught cleanly by custom hook handler state
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-white tracking-tight">
            {isSignUp ? 'Create Corporate Account' : 'Access Calculator Terminal'}
          </h2>
          <p className="text-xs text-slate-400 mt-1.5">
            {isSignUp ? 'Register to compute individual optimization tracks' : 'Provide authorized access credentials'}
          </p>
        </div>

        {authError && (
          <div className="mb-4 bg-rose-950/30 border border-rose-500/20 rounded-xl p-3 flex items-center gap-2.5 text-xs text-rose-400">
            <ShieldAlert className="w-4 h-4 shrink-0" />
            <span>{authError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {isSignUp && (
            <div className="relative">
              <User className="absolute left-3 top-3.5 w-4 h-4 text-slate-500" />
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-10 pr-3 py-2.5 text-sm text-slate-200 outline-none focus:border-indigo-500 transition-colors"
                required
              />
            </div>
          )}

          <div className="relative">
            <Mail className="absolute left-3 top-3.5 w-4 h-4 text-slate-500" />
            <input
              type="email"
              placeholder="Corporate Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-10 pr-3 py-2.5 text-sm text-slate-200 outline-none focus:border-indigo-500 transition-colors"
              required
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-3 top-3.5 w-4 h-4 text-slate-500" />
            <input
              type="password"
              placeholder="Access Key Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-10 pr-3 py-2.5 text-sm text-slate-200 outline-none focus:border-indigo-500 transition-colors"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm rounded-xl py-2.5 transition-colors cursor-pointer mt-2"
          >
            {isSignUp ? 'Establish Identity' : 'Authenticate Session'}
          </button>
        </form>

        <div className="text-center mt-5 pt-4 border-t border-slate-800/60">
          <button
            onClick={() => {
              setIsSignUp(!isSignUp);
              clearError(null);
            }}
            className="text-xs text-indigo-400 hover:text-indigo-300 font-medium transition-colors cursor-pointer"
          >
            {isSignUp ? 'Already authenticated? Login here' : 'Need unique tracking? Register account'}
          </button>
        </div>
      </div>
    </div>
  );
}