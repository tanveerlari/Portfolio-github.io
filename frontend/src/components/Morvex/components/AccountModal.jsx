import React from 'react';
import { X } from 'lucide-react';

export default function AccountModal({ isOpen, onClose, onSignIn }) {
  if (!isOpen) return null;

  return (
    <div
      className="mv-backdrop fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="mv-modal-panel w-full max-w-[400px] rounded-3xl border border-white/15 bg-[#121010] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <span className="text-[11px] uppercase tracking-[0.26em] text-[#cbb69b]">
            MORVEX PRIVÉ
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close account sign in"
            className="text-white/60 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <h3 className="text-[22px] font-light text-white">Welcome to Morvex</h3>
        <p className="text-[13px] text-white/65 mt-1.5 leading-relaxed">
          Sign in to track orders, enjoy complimentary shipping over $100, and
          access private seasonal releases.
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSignIn();
          }}
          className="mt-5 space-y-3"
        >
          <input
            type="email"
            required
            placeholder="Email address"
            className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-2.5 text-[13px] text-white placeholder:text-white/40 focus:border-[#e8d9c5] focus:outline-none"
          />
          <input
            type="password"
            required
            placeholder="Password"
            className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-2.5 text-[13px] text-white placeholder:text-white/40 focus:border-[#e8d9c5] focus:outline-none"
          />
          <button
            type="submit"
            className="mv-tap w-full rounded-full bg-[#f7f4ef] hover:bg-white text-[#121010] py-2.5 text-[13px] font-medium transition cursor-pointer"
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}
