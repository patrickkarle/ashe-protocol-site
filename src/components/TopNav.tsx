/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Shield, BookOpen, X, Info, Check, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function TopNav() {
  const [isSpecOpen, setIsSpecOpen] = useState(false);

  const navItems = [
    { name: 'Thesis', href: '#thesis' },
    { name: 'Two Layers', href: '#two-layers' },
    { name: 'Four Arms', href: '#four-arms' },
    { name: 'Proof', href: '#proof' },
    { name: 'ATT&CK', href: '#attack' },
    { name: 'Decisions', href: '#decisions' }
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 h-14 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md antialiased transition-colors duration-150 flex items-center justify-between px-4 sm:px-8">
        <div className="flex items-center gap-6 sm:gap-8">
          {/* Logo Brand */}
          <div className="flex items-center gap-2">
            <span className="text-white font-black tracking-widest text-lg sm:text-xl font-mono">
              ASHE
            </span>
            <span className="font-mono text-[8px] tracking-widest text-[#3b82f6] uppercase font-extrabold bg-[#3b82f6]/10 px-1.5 py-0.5 rounded border border-[#3b82f6]/20">
              SECURE
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-6 text-[9.5px] font-bold tracking-widest uppercase text-slate-300">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className="hover:text-blue-400 hover:scale-105 active:scale-95 transition-all"
              >
                {item.name}
              </a>
            ))}
          </div>
        </div>

        {/* Call to Action Trigger */}
        <div className="flex items-center gap-2 sm:gap-3">
          <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-emerald-950/30 border border-emerald-500/20 px-2 py-0.5 text-[9px] font-mono tracking-wider font-semibold text-emerald-400">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            v0.1.0-draft
          </span>
          <button
            id="get-spec-btn"
            className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded shadow-[0_2px_10px_rgba(59,130,246,0.25)] hover:shadow-[0_2px_15px_rgba(59,130,246,0.35)] transition-all cursor-pointer font-sans"
            onClick={() => setIsSpecOpen(true)}
          >
            Read the spec
          </button>
        </div>
      </nav>

      {/* Modern specification overlay modal (gorgeously avoiding browser blocks) */}
      <AnimatePresence>
        {isSpecOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop blurring effect */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              onClick={() => setIsSpecOpen(false)}
            />

            {/* Modal Sheet Container */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 10 }}
              className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-2xl p-6 sm:p-8"
            >
              {/* Header */}
              <div className="flex items-start justify-between pb-4 border-b border-slate-850">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-lg bg-blue-900/40 border border-blue-500/30 flex items-center justify-center text-blue-400">
                    <BookOpen className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="font-display text-base font-bold text-white">
                      ASHE Protocol Specification
                    </h4>
                    <span className="font-mono text-[9px] text-slate-500 block">
                      v0.1.0-draft &bull; 39 ADRs
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setIsSpecOpen(false)}
                  className="rounded p-1 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Specification Document Excerpt Summary */}
              <div className="my-6 space-y-4 font-sans text-xs text-slate-400 leading-relaxed max-h-[320px] overflow-y-auto">
                <p className="text-slate-300 font-semibold flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-blue-400 animate-pulse" />
                  Consortium Release Status: Pending Signature Validation
                </p>
                <p>
                  The formal ASHE Protocol specification defines the requirements for cryptographic capabilities exchanges, broker-interceptor topologies, and offline receipt ledger architectures.
                </p>
                
                {/* Embedded sections block */}
                <div className="bg-slate-950 p-4 rounded-lg border border-slate-850 font-mono text-[10.5px] text-slate-300 space-y-2">
                  <div className="flex justify-between text-blue-400 font-bold border-b border-slate-900 pb-1.5 mb-1.5 uppercase tracking-wider text-[9px]">
                    <span>Spec Section</span>
                    <span>Conformance Status</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>&sect; 1. WASHE (Web Surface Policies)</span>
                    <span className="text-emerald-400 font-bold text-[9px] bg-emerald-950/40 border border-emerald-500/20 px-1.5 py-0.2 rounded">CONFORMANT</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>&sect; 2. CASHE (Inter-process Isolation)</span>
                    <span className="text-emerald-400 font-bold text-[9px] bg-emerald-950/40 border border-emerald-500/20 px-1.5 py-0.2 rounded">CONFORMANT</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>&sect; 3. AASHE (Execution Authorization)</span>
                    <span className="text-emerald-400 font-bold text-[9px] bg-emerald-950/40 border border-emerald-500/20 px-1.5 py-0.2 rounded">CONFORMANT</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>&sect; 4. Cryptographic Proof Chain</span>
                    <span className="text-yellow-400 font-bold text-[9px] bg-yellow-950/40 border border-yellow-500/20 px-1.5 py-0.2 rounded">AUDIT PENDING</span>
                  </div>
                </div>

                <p className="italic text-slate-500">
                  Notice: All compliance definitions align strictly with Phase 3a of the Continuum testing standard ledger validation checks. Stepped replay validation logs are available on the home panel.
                </p>
              </div>

              {/* Actions */}
              <div className="pt-4 border-t border-slate-850 flex justify-end gap-3">
                <button
                  onClick={() => setIsSpecOpen(false)}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold px-4 py-2 rounded cursor-pointer transition-colors"
                >
                  Dismiss
                </button>
                <button
                  onClick={() => {
                    setIsSpecOpen(false);
                  }}
                  className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-4 py-2 rounded cursor-pointer transition-colors flex items-center gap-1.5"
                >
                  <Check className="h-3.5 w-3.5" />
                  Acknowledge Draft
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
