/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, ArrowRight, Play, ArrowLeft, RefreshCw, Cpu, Layers, Bookmark } from 'lucide-react';

export default function ClosingVision() {
  const [activeStep, setActiveStep] = useState<1 | 2>(1);

  useEffect(() => {
    // Automated fade switch every 6 seconds to alternate the step images
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev === 1 ? 2 : 1));
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="vision" className="relative bg-slate-950 px-4 py-24 sm:px-6 lg:px-8 border-t border-slate-900">
      <div className="mx-auto max-w-5xl relative z-10">
        
        {/* Core Vision & Thesis Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          {/* Left Column: Thesis restate */}
          <div className="lg:col-span-6 text-left">
            <span className="font-mono text-xs font-semibold tracking-wider text-[#3b82f6] uppercase block mb-2">
              07 / CORE MANDATE
            </span>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl text-balance font-semibold">
              The Sovereign Trust Layer of the Agent Economy
            </h2>
            <p className="mt-6 font-sans text-sm text-slate-300 leading-relaxed">
              We cannot build an autonomous agent economy on top of sandboxes that merely isolate scripts. Safety is not a wall built after the fact—it is the construction invariant itself. ASHE ensures that agents are formally governed, bound to cryptographic scopes, and held accountable under unforgeable signatures.
            </p>
            <p className="mt-4 font-sans text-sm text-slate-400 leading-relaxed">
              By separating authorization from execution context, ASHE provides developers, enterprise, and infrastructure brokers the metrics needed to operate autonomous integrations without fearing unbounded operational or financial loop liability.
            </p>
          </div>

          {/* Right Column: Two-step fade sequence of compliance images */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="border border-slate-800 bg-slate-900/40 p-6 rounded-lg flex-1 flex flex-col justify-between backdrop-blur-md relative">
              <div>
                <span className="font-mono text-[10px] font-bold text-[#3b82f6] tracking-wider uppercase block mb-1">
                  COMPLIANCE INTEGRATION PIPELINE
                </span>
                <span className="font-display text-sm font-semibold text-slate-200 block mb-2">
                  Cascade Phase: {activeStep === 1 ? 'Phase 1 (Benefit Cascade)' : 'Phase 2 (Sovereign Vision)'}
                </span>
                <p className="font-sans text-[11px] text-slate-400 leading-snug mb-4">
                  Cryptographic verification sequence illustrating the cascading downstream compliance benefits of core ASHE integration.
                </p>
              </div>

              {/* Steps Animation Canvas Fallback Container */}
              <div className="relative min-h-[200px] rounded border border-slate-800 bg-black overflow-hidden flex items-center justify-center p-6 text-center">
                <AnimatePresence mode="wait">
                  {activeStep === 1 ? (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.6 }}
                      className="absolute inset-0 flex flex-col items-center justify-center p-6"
                    >
                      {/* image loader */}
                      <img
                        src="/assets/06-benefit-cascade.png"
                        alt="Benefit Cascade Illustration"
                        className="absolute inset-0 h-full w-full object-cover opacity-15 pointer-events-none"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                        }}
                      />

                      <div className="relative z-10 flex flex-col items-center">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#3b82f6]/10 border border-[#3b82f6]/20 text-[#3b82f6] mb-3 animate-pulse">
                          <Layers className="h-6 w-6" />
                        </div>
                        <span className="font-mono text-[10px] font-bold text-[#3b82f6] uppercase tracking-widest block">
                          Phase 1: 06-Benefit-Cascade
                        </span>
                        <span className="font-display text-xs text-slate-200 block mt-1.5 max-w-[280px] leading-relaxed">
                          Visualizing downstream delegation pathways. Policy scopes propagate safely across sub-agent threads.
                        </span>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.6 }}
                      className="absolute inset-0 flex flex-col items-center justify-center p-6"
                    >
                      <img
                        src="/assets/07-vision-close.png"
                        alt="Vision Close Illustration"
                        className="absolute inset-0 h-full w-full object-cover opacity-15 pointer-events-none"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                        }}
                      />

                      <div className="relative z-10 flex flex-col items-center">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-950/40 border border-blue-500/20 text-[#3b82f6] mb-3 animate-pulse">
                          <Cpu className="h-6 w-6" />
                        </div>
                        <span className="font-mono text-[10px] font-bold text-[#3b82f6] uppercase tracking-widest block">
                          Phase 2: 07-Vision-Close
                        </span>
                        <span className="font-display text-xs text-slate-200 block mt-1.5 max-w-[280px] leading-relaxed">
                          The end-state of total architectural accountability. Real-world physical payment grids bound stateless-ly.
                        </span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Indicator dots and toggles */}
              <div className="mt-4 flex items-center justify-between border-t border-slate-900/40 pt-4">
                <div className="flex gap-2">
                  <span className={`h-2 w-2 rounded-full transition-colors ${activeStep === 1 ? 'bg-[#3b82f6]' : 'bg-slate-700'}`} />
                  <span className={`h-2 w-2 rounded-full transition-colors ${activeStep === 2 ? 'bg-[#3b82f6]' : 'bg-slate-700'}`} />
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setActiveStep(activeStep === 1 ? 2 : 1)}
                    className="inline-flex items-center gap-1.5 bg-slate-950 border border-slate-800 px-2.5 py-1 text-[9px] font-mono text-slate-400 hover:text-slate-200 rounded cursor-pointer font-bold uppercase tracking-wider"
                  >
                    <RefreshCw className="h-2.5 w-2.5" />
                    TOGGLE SEQUENCE
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Area Section */}
        <footer className="border-t border-slate-850 pt-12 mt-12 sm:pb-4 font-sans text-xs text-slate-500">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pb-8">
            <div className="flex items-center gap-2 text-left">
              <div className="flex h-8 w-8 items-center justify-center rounded bg-slate-950 border border-slate-850">
                <Bookmark className="h-4.5 w-4.5 text-slate-400" />
              </div>
              <div>
                <span className="font-display text-xs font-bold text-slate-300 uppercase tracking-widest block">
                  ASHE CONSORTIUM
                </span>
                <span className="font-mono text-[9px] text-slate-500">
                  BUILD SPECIFICATION v0.1.0-draft
                </span>
              </div>
            </div>

            {/* Regulatory hashes / anchors to reinforce confidence */}
            <div className="flex flex-wrap items-center gap-4 text-slate-400 font-mono text-[9px] text-left md:text-right">
              <span>SHA256-MTLS: <strong>c0ae8120bda3...</strong></span>
              <span>•</span>
              <span>CONFORMANCE: <strong>PHASE-3A-PASSED</strong></span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-t border-slate-900/60 pt-6 gap-4 text-center sm:text-left">
            <span>
              &copy; {new Date().getFullYear()} ASHE Security Protocol Working Group. All rights reserved.
            </span>
            <div className="flex items-center justify-center gap-4 text-slate-400">
              <span className="hover:text-slate-200 transition-colors cursor-pointer select-none">Consensus Spec</span>
              <span>•</span>
              <span className="hover:text-slate-200 transition-colors cursor-pointer select-none">Mitre ATT&CK Compliance</span>
              <span>•</span>
              <span className="hover:text-slate-200 transition-colors cursor-pointer select-none">Legal Custody</span>
            </div>
          </div>
        </footer>

      </div>
    </section>
  );
}
