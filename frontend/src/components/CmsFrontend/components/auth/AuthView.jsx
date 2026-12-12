import React, { useState } from 'react';
import { Eye, EyeOff, AlertCircle } from 'lucide-react';
import api from '../../lib/api.js';
import logoImg from '../../app/icon.png';

export default function AuthView({ onAuthSuccess, onDemoLogin }) {
  const [contactNumber, setContactNumber] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    const phone = contactNumber.trim();
    const pass = password.trim();

    if (!phone || !pass) {
      setError('Please enter your contact number and password');
      return;
    }

    if (phone.length > 10) {
      setError('Contact number cannot exceed 10 digits');
      return;
    }

    if (pass.length > 15) {
      setError('Password cannot exceed 15 characters');
      return;
    }

    setLoading(true);

    try {
      // Standard Secure Login via Contact Number & Password
      const res = await api.post('/auth/login', {
        contact_number: phone,
        password: pass,
      });

      onAuthSuccess(res.data.token, res.data.user);
    } catch (err) {
      const message = err.response?.data?.error || 'Invalid contact number or password';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 bg-slate-50 dark:bg-slate-950 transition-colors duration-200">
      
      {/* Login Card */}
      <div className="w-full max-w-[420px] bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-[28px] p-8 sm:p-10 shadow-[0_12px_45px_rgba(0,0,0,0.06)] dark:shadow-[0_12px_45px_rgba(0,0,0,0.3)]">
        
        {/* Kaizennic Logo */}
        <div className="flex justify-center mb-8">
          <img
            src={logoImg}
            alt="Kaizennic Logo"
            className="w-16 h-16 sm:w-20 sm:h-20 object-contain drop-shadow-sm select-none"
          />
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mb-6 p-3 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 rounded-xl text-xs text-red-600 dark:text-red-400 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-6">
          
          {/* Contact Number */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="block text-sm font-semibold text-slate-800 dark:text-slate-100">
                Contact Number
              </label>
              <span className="text-[11px] font-medium text-slate-400">
                {contactNumber.length}/10
              </span>
            </div>
            <input
              type="tel"
              inputMode="numeric"
              pattern="[0-9]*"
              autoComplete="tel"
              required
              maxLength={10}
              placeholder="Enter your 10-digit number"
              value={contactNumber}
              onChange={(e) => {
                const numericOnly = e.target.value.replace(/\D/g, '');
                setContactNumber(numericOnly.slice(0, 10));
              }}
              className="w-full px-4 py-3 bg-[#f8fafc] dark:bg-slate-800/80 border border-slate-200/90 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
            />
          </div>

          {/* Password */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="block text-sm font-semibold text-slate-800 dark:text-slate-100">
                Password
              </label>
              <span className="text-[11px] font-medium text-slate-400">
                {password.length}/15
              </span>
            </div>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                required
                maxLength={15}
                placeholder="Enter password (max 15)"
                value={password}
                onChange={(e) => setPassword(e.target.value.slice(0, 15))}
                className="w-full pl-4 pr-11 py-3 bg-[#f8fafc] dark:bg-slate-800/80 border border-slate-200/90 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 p-1 cursor-pointer transition"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Login Button with Glow Effect */}
          <div className="pt-2 space-y-3">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 font-semibold text-sm hover:bg-slate-50 dark:hover:bg-slate-700/80 transition duration-200 cursor-pointer shadow-[0_8px_22px_rgba(244,63,94,0.22)] dark:shadow-[0_8px_25px_rgba(244,63,94,0.18)] disabled:opacity-60"
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>

            {onDemoLogin && (
              <button
                type="button"
                onClick={onDemoLogin}
                className="w-full py-3 rounded-full border border-blue-200 dark:border-blue-800/70 bg-blue-50/80 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 font-semibold text-xs hover:bg-blue-100/80 dark:hover:bg-blue-900/50 transition duration-200 cursor-pointer"
              >
                Preview Demo Workspace (Offline UI)
              </button>
            )}
          </div>

        </form>

      </div>
    </div>
  );
}
