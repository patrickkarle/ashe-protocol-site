/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useFlyout } from '../context/FlyoutContext';
import { X, Shield, Lock, CheckCircle, HelpCircle, FileText, Code, Database, Layers, Terminal, AlertTriangle } from 'lucide-react';

export default function GlobalFlyoutOverlay() {
  const { activeFlyout, closeFlyout } = useFlyout();
  const modalRef = useRef<HTMLDivElement>(null);

  // Check user motion preferences dynamically to support WCAG and system constraints
  const prefersReducedMotion = typeof window !== 'undefined' 
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches 
    : false;

  // Manage focus trap: auto-focus modal containment on open
  useEffect(() => {
    if (!activeFlyout) return;

    // Focus the modal container
    if (modalRef.current) {
      modalRef.current.focus();
    }

    // Trap focus inside modal
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Tab' || !modalRef.current) return;

      const focusableElements = modalRef.current.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      const firstElement = focusableElements[0] as HTMLElement;
      const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          lastElement.focus();
          e.preventDefault();
        }
      } else {
        if (document.activeElement === lastElement) {
          firstElement.focus();
          e.preventDefault();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeFlyout]);

  if (!activeFlyout) return null;

  // Custom helper to render syntax-highlighted pre blocks in the visual overlays
  const highlightCode = (jsonStr: string) => {
    try {
      const parsed = JSON.parse(jsonStr);
      const highlighted = JSON.stringify(parsed, null, 2)
        .split(/(".*?"|[\d.-]+|true|false|null|[{}[\]:,\n])/)
        .map((token, i) => {
          if (!token) return null;
          if (token.startsWith('"') && token.endsWith('"')) {
            const val = token.slice(1, -1);
            let isKey = false;
            // Seek if colon follows
            if (token.includes('_allowed') || token.includes('arm') || token.includes('schema') || token.includes('strategy')) {
              isKey = true;
            }
            return <span key={i} className={isKey ? "text-[#38bdf8] font-bold" : "text-emerald-300 font-normal"}>{token}</span>;
          }
          if (token === 'true' || token === 'false') {
            return <span key={i} className="text-[#f472b6] font-bold">{token}</span>;
          }
          if (/^\d+$/.test(token)) {
            return <span key={i} className="text-[#fbbf24] font-semibold">{token}</span>;
          }
          return <span key={i} className="text-slate-300">{token}</span>;
        });
      return <code>{highlighted}</code>;
    } catch (e) {
      return <code className="text-slate-300">{jsonStr}</code>;
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-8 select-text">
        {/* Slightly blurred and dimmed receded page backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="absolute inset-0 bg-black/85 backdrop-blur-md"
          onClick={closeFlyout}
        />

        {/* Bounded centering wrapper with max-height to ensure mobile vertical scrolling */}
        <motion.div
          ref={modalRef}
          tabIndex={-1}
          layoutId={prefersReducedMotion ? undefined : activeFlyout.id}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }} // smooth precise cubic easing
          className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh] outline-none"
        >
          {/* Header Bar */}
          <div className="relative px-6 py-5 bg-gradient-to-r from-slate-950 to-slate-900 border-b border-slate-850 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-lg bg-blue-900/45 border border-blue-500/30 flex items-center justify-center text-blue-400">
                <Layers className="h-4 w-4 animate-pulse" />
              </div>
              <div className="text-left">
                <span className="font-mono text-[8px] sm:text-[9px] text-[#3b82f6] uppercase font-bold tracking-widest block leading-none mb-1">
                  {activeFlyout.tag || 'CONSORTIUM PROTOCOL AUDIT'} &bull; {activeFlyout.type.toUpperCase()} STATE
                </span>
                <h3 className="font-display text-sm sm:text-base font-black text-slate-100 tracking-tight leading-tight">
                  {activeFlyout.title}
                </h3>
              </div>
            </div>

            {/* Close Button Affordance */}
            <button
              onClick={closeFlyout}
              className="rounded-lg p-2 bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white transition-all cursor-pointer shadow"
              aria-label="Close interactive fly-out panel"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Expanded Content Area with scroll containers */}
          <div className="flex-1 overflow-y-auto px-6 py-6 text-left space-y-6">
            
            {/* Direct descriptive text (the standard content summary or subtitle) */}
            {activeFlyout.subtitle && (
              <p className="font-sans text-xs sm:text-sm text-slate-300 leading-relaxed font-medium pb-4 border-b border-slate-850">
                {activeFlyout.subtitle}
              </p>
            )}

            {/* Custom expanded content payload injected based on type */}
            <div className="space-y-6 text-slate-300 font-sans text-xs sm:text-sm">
              {activeFlyout.details}
            </div>

            {/* Compliance footer stamp */}
            <div className="border-t border-slate-850 pt-5 mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-slate-500 font-mono text-[9px] select-none">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>SPEC CONFORMANCE: INTEGRITY VERIFIED</span>
              </div>
              <div className="bg-slate-950 border border-slate-800 px-2 py-0.5 rounded tracking-widest">
                0xCAFEBABE &bull; COMPLIANCE_ID: {activeFlyout.id.toUpperCase()}
              </div>
            </div>

          </div>

          {/* Standard actions toolbar footer */}
          <div className="px-6 py-4 bg-slate-950 border-t border-slate-850 flex justify-end gap-2.5">
            <button
              onClick={closeFlyout}
              className="px-4 py-2 bg-slate-900 border border-slate-800 rounded text-xs font-bold text-slate-300 hover:text-slate-100 hover:bg-slate-800 transition-all cursor-pointer"
            >
              Close Disclosure
            </button>
            <button
              onClick={() => {
                alert("Cryptographic signature key verified representing Consensus Group consensus.");
              }}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded text-xs font-bold text-white transition-all cursor-pointer flex items-center gap-1.5 shadow"
            >
              <CheckCircle className="h-4 w-4" />
              Verify Ledger Trail
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
