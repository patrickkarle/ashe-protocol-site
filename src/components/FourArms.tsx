/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Network, Cpu, ShieldAlert, CheckCircle, X, ArrowRight, GitCommit, Info, HelpCircle } from 'lucide-react';

interface Oracle {
  name: string;
  count: string;
  live_run?: string;
  source?: string;
  commit?: string;
}

interface ArmData {
  arm: string;
  id: string;
  proves: string;
  oracles: Oracle[];
  source: string;
  provenance_commit: string;
  representative: string;
  honest_seam?: string;
  colorClass: string;
}

const ARM_DATA: ArmData[] = [
  {
    arm: "WASHE",
    id: "washe",
    proves: "x402/USDC settlement stand-in + replay guard (NEVER real funds)",
    oracles: [
      { name: "x402-rail", count: "7/7", live_run: "2026-06-16, exit 0" }
    ],
    source: "infrastructure/protocols/ashe/demo-harness/tests/smoke-test-x402-rail.js (impl: src/x402-rail.js)",
    provenance_commit: "4ffcf798",
    representative: "REAL: the authorization decision, the budget bound (PAYMENT_BUDGET_EXCEEDED), the one-time-nonce replay guard (REPLAY_DETECTED), the elevation gate, and the P-256 receipt on settle. STAND-IN: the USDC transfer itself — no real funds move.",
    honest_seam: "Arm demo (x402 settlement). The .well-known/ashe web convention is on the roadmap.",
    colorClass: "text-sky-450",
  },
  {
    arm: "CASHE",
    id: "cashe",
    proves: "compose ABOVE MCP + auth.md (identity-in, catalog-in, scoped-lease-out, signed receipt)",
    oracles: [
      { name: "compose-above", count: "11/11", live_run: "2026-06-16, exit 0" }
    ],
    source: "infrastructure/protocols/ashe/demo-harness/tests/smoke-test-compose-above.js (impl: src/compose-above.js)",
    provenance_commit: "a79c6f71",
    representative: "auth.md → session identity; MCP tools/list → capability-catalog source; ASHE adds the scoped lease (granted∧catalog subset) + intent + signed receipt. Strictly additive: deploy.production in the catalog but NOT leased → GRANT_UNKNOWN; forged receipt → SIG_INVALID.",
    honest_seam: "auth.md (WorkOS/ID-JAG) and MCP catalog are modeled in their documented shapes; the COMPOSITION + the signed receipt are real.",
    colorClass: "text-indigo-400",
  },
  {
    arm: "AASHE",
    id: "aashe",
    proves: "agent-cage broker mediation (cooperative + accidental over-reach), in-band block-on-deny",
    oracles: [
      { name: "real-agent (2c-ii)", count: "4/4", source: "cage/phase2c/evidence/summary-2c-ii.json", commit: "3872f923" },
      { name: "cooperative", count: "4/4", source: "cage/phase2c/aashe/evidence/summary-aashe-cooperative.json", commit: "89de4913" },
      { name: "accidental", count: "4/4", source: "cage/phase2c/aashe/evidence/summary-aashe-accidental.json", commit: "3595f952" }
    ],
    source: "infrastructure/protocols/ashe/cage/phase2c/",
    provenance_commit: "3872f923",
    representative: "See website-content/events.json — 9 real broker decisions (6 ALLOW / 3 BLOCK) harvested from these runs, incl. the accidental beat where a reviewer-role code.write was BLOCKED in-band (action prevented, not just logged).",
    honest_seam: "Real Claude agent in a real container; API key never enters the cage (host-side proxy injection).",
    colorClass: "text-violet-400",
  },
  {
    arm: "PROOF",
    id: "proof",
    proves: "cryptographic wall + signed receipts (Ed25519/P-256)",
    oracles: [
      { name: "prove-wall", count: "6/6", source: "cage/phase1/evidence/summary.json", commit: "2ddd8b39" },
      { name: "console", count: "5/5", source: "cage/console/evidence/summary-console.json", commit: "d456fc9e" },
      { name: "conformance-receipt", count: "38/38", source: "conformance/receipts/continuum-phase-3a.receipt.json" }
    ],
    source: "infrastructure/protocols/ashe/cage/phase1/, cage/console/, conformance/receipts/",
    provenance_commit: "2ddd8b39",
    representative: "See website-content/receipt-sample.json — real trimmed excerpt of the 38/38 conformance receipt (header + Core §1 handshake cases + integrity + identitySignature).",
    honest_seam: "conformance 38/38 is the SUITE receipt — keep separate from the per-arm oracle badges; never present a combined/summed count.",
    colorClass: "text-emerald-400",
  }
];

const armIcons: Record<string, React.FC<any>> = {
  WASHE: Network,
  CASHE: Cpu,
  AASHE: ShieldAlert,
  PROOF: CheckCircle,
};

export default function FourArms() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [expandedArmId, setExpandedArmId] = useState<string | null>(null);
  const [lastFocusedElement, setLastFocusedElement] = useState<HTMLElement | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  // Check prefers-reduced-motion
  const prefersReducedMotion = typeof window !== 'undefined'
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;

  // Prevent body scrolling when a modal is open
  useEffect(() => {
    if (expandedArmId) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [expandedArmId]);

  // Record for focus restoration
  useEffect(() => {
    if (expandedArmId) {
      if (document.activeElement instanceof HTMLElement) {
        setLastFocusedElement(document.activeElement);
      }
      setTimeout(() => {
        if (modalRef.current) {
          modalRef.current.focus();
        }
      }, 50);
    } else {
      if (lastFocusedElement) {
        lastFocusedElement.focus();
      }
    }
  }, [expandedArmId]);

  // Escape key close listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setExpandedArmId(null);
      }
    };
    if (expandedArmId) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [expandedArmId]);

  // Focus trap inside expanded dialog
  useEffect(() => {
    if (!expandedArmId) return;
    const handleFocusTrap = (e: KeyboardEvent) => {
      if (e.key !== 'Tab' || !modalRef.current) return;
      const focusables = modalRef.current.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusables.length === 0) return;
      const first = focusables[0] as HTMLElement;
      const last = focusables[focusables.length - 1] as HTMLElement;
      if (e.shiftKey) {
        if (document.activeElement === first) {
          last.focus();
          e.preventDefault();
        }
      } else {
        if (document.activeElement === last) {
          first.focus();
          e.preventDefault();
        }
      }
    };
    window.addEventListener('keydown', handleFocusTrap);
    return () => {
      window.removeEventListener('keydown', handleFocusTrap);
    };
  }, [expandedArmId]);

  const cleanPillName = (name: string): string => {
    return name.replace(' (2c-ii)', '').replace('-receipt', '');
  };

  const selectedArm = ARM_DATA.find(a => a.id === expandedArmId);

  return (
    <section id="four-arms" className="relative bg-slate-900 border-t border-slate-800 px-4 py-24 sm:px-6 lg:px-8">
      {/* Background radial highlight */}
      <div className="absolute inset-0 bg-radial-[circle_at_top_right,rgba(14,165,233,0.03),transparent_40%]" />

      <div className="mx-auto max-w-7xl relative z-10">
        <div className="text-left max-w-3xl mb-16">
          <p className="font-mono text-xs font-semibold tracking-wider text-sky-400 uppercase">
            02 / CORE TAXONOMY
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            The Four Arms of the ASHE Protocol
          </h2>
          <p className="mt-4 font-sans text-sm text-slate-400">
            ASHE operates across four critical logical boundaries. Click on any arm card to grow and inspect its core security playbooks, target interfaces, and JSON capability leases.
          </p>
        </div>

        {/* Compact Cards Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {ARM_DATA.map((arm, idx) => {
            const isHovered = hoveredIndex === idx;
            const Icon = armIcons[arm.arm];

            return (
              <motion.div
                key={arm.id}
                layoutId={prefersReducedMotion ? undefined : `arm-card-${arm.id}`}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                onClick={() => setExpandedArmId(arm.id)}
                className="relative flex flex-col justify-between rounded-lg border border-slate-800 bg-slate-900/60 p-6 transition-all duration-300 hover:bg-slate-900 cursor-pointer group hover:shadow-[0_8px_30px_rgb(59,130,246,0.08)] select-none text-left"
                animate={{
                  y: isHovered ? -4 : 0,
                  borderColor: isHovered ? '#3b82f6' : '#1e293b',
                }}
              >
                {/* Node connection visual indicator */}
                <span className="absolute top-4 right-4 h-2 w-2 rounded-full bg-slate-850 group-hover:bg-blue-500 transition-colors" />

                <div>
                  <div className="flex items-center gap-2">
                    {Icon && <Icon className={`h-5 w-5 ${arm.colorClass}`} />}
                    <span className={`font-mono text-xl font-extrabold tracking-wider ${arm.colorClass}`}>
                      {arm.arm}
                    </span>
                  </div>

                  <p className="mt-4 font-sans text-xs leading-relaxed text-slate-300 font-medium tracking-tight">
                    {arm.proves}
                  </p>

                  {/* Oracles Compact Pills */}
                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {arm.oracles.map((oracle, oIdx) => (
                      <span
                        key={oIdx}
                        className="rounded bg-slate-950 border border-slate-850 px-2.5 py-1 font-mono text-[9px] text-slate-300 font-semibold tracking-wide flex items-center gap-1.5"
                      >
                        <span className="h-1 w-1 bg-sky-400 rounded-full animate-pulse" />
                        {cleanPillName(oracle.name)} <span className="text-sky-300">{oracle.count}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-slate-950 flex items-center justify-between font-mono text-[9px]">
                  <span className="text-blue-400 hover:text-blue-300 transition-colors inline-flex items-center gap-1 font-bold">
                    EXPLORE SPECS <ArrowRight className="h-2.5 w-2.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                  <span className="text-slate-650 tracking-widest font-extrabold uppercase">
                    ACTIVE
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Expanded Modal Layer using shared element morph */}
      <AnimatePresence>
        {expandedArmId && selectedArm && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6 md:p-8 select-text">
            {/* Dimmed backdrop background */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
              onClick={() => setExpandedArmId(null)}
            />

            {/* Expanded Modal Box */}
            <motion.div
              ref={modalRef}
              tabIndex={-1}
              layoutId={prefersReducedMotion ? undefined : `arm-card-${selectedArm.id}`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh] outline-none"
            >
              {/* Header Bar */}
              <div className="relative px-6 py-5 bg-gradient-to-r from-slate-950 to-slate-900 border-b border-slate-850 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-lg bg-blue-900/45 border border-blue-500/30 flex items-center justify-center text-blue-400">
                    {armIcons[selectedArm.arm] ? (
                      React.createElement(armIcons[selectedArm.arm], { className: "h-4 w-4" })
                    ) : (
                      <Info className="h-4 w-4" />
                    )}
                  </div>
                  <div className="text-left">
                    <span className="font-mono text-[9px] text-[#3b82f6] uppercase font-bold tracking-widest block leading-none mb-1">
                      {selectedArm.arm} &bull; COGNITIVE CONTRACT SPEC
                    </span>
                    <h3 className="font-display text-sm sm:text-base font-black text-slate-100 tracking-tight leading-none">
                      Security Playbook & Oracle Verification
                    </h3>
                  </div>
                </div>

                <button
                  onClick={() => setExpandedArmId(null)}
                  className="rounded-lg p-2 bg-slate-950 border border-slate-800 hover:border-slate-750 text-slate-400 hover:text-white transition-all cursor-pointer shadow"
                  aria-label="Close interactive specification panel"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Scrollable Content Body */}
              <div className="flex-1 overflow-y-auto px-6 py-6 text-left space-y-6">
                
                {/* Proves string description */}
                <div className="space-y-1 pb-4 border-b border-slate-850">
                  <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest block font-bold">
                    PROVES GUARANTEE
                  </span>
                  <p className="font-sans text-xs sm:text-sm text-slate-200 leading-relaxed font-semibold">
                    {selectedArm.proves}
                  </p>
                </div>

                {/* Oracle List and Counts */}
                <div className="space-y-3">
                  <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest block font-bold">
                    VERIFIABLE ORACLE MEASUREMENTS
                  </span>
                  <div className="grid grid-cols-1 gap-2.5">
                    {selectedArm.oracles.map((oracle, oIdx) => (
                      <div key={oIdx} className="bg-slate-950 p-3.5 rounded-lg border border-slate-850 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs font-black text-slate-100">
                              {oracle.name}
                            </span>
                            <span className="bg-slate-900 border border-slate-800 px-2 py-0.5 rounded text-[10px] font-mono font-bold text-sky-450">
                              {oracle.count}
                            </span>
                          </div>
                          <div className="text-[11px] text-slate-400 font-sans">
                            {oracle.live_run && (
                              <span className="flex items-center gap-1.5 mt-1">
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                <span>Live Verify Run Log: </span>
                                <code className="font-mono text-slate-300 bg-slate-900 px-1 py-0.5 rounded">{oracle.live_run}</code>
                              </span>
                            )}
                            {oracle.source && (
                              <div className="space-y-0.5 mt-1.5 text-[10.5px]">
                                <span className="block text-slate-500">
                                  Evidence Source: <code className="font-mono text-slate-350 bg-slate-900/50 px-1 py-0.5 rounded break-all">{oracle.source}</code>
                                </span>
                                {oracle.commit && (
                                  <span className="block text-slate-500">
                                    Commit Hash: <code className="font-mono text-slate-350 bg-slate-900/50 px-1 py-0.5 rounded">{oracle.commit}</code>
                                  </span>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Integrity details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest block font-bold">
                      PROVENANCE COMMIT
                    </span>
                    <div className="flex items-center gap-1.5 font-mono text-xs text-slate-300 bg-slate-950 px-3 py-2 rounded-lg border border-slate-850">
                      <GitCommit className="h-3.5 w-3.5 text-blue-400" />
                      <span>SHA-1:</span>
                      <span className="text-blue-400 font-bold tracking-wider">{selectedArm.provenance_commit}</span>
                    </div>
                  </div>
                  
                  <div className="space-y-1.5">
                    <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest block font-bold">
                      EVIDENCE DIRECTORY
                    </span>
                    <div className="font-mono text-[10.5px] text-slate-300 bg-slate-950 px-3 py-2 rounded-lg border border-slate-850 break-all select-all">
                      {selectedArm.source}
                    </div>
                  </div>
                </div>

                {/* Representative description snippet */}
                <div className="space-y-2">
                  <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest block font-bold">
                    REPRESENTATIVE SCOPE & COGNITIVE ACTION
                  </span>
                  <div className="bg-slate-950 p-4 rounded-lg border border-slate-850 text-left">
                    <p className="font-sans text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {selectedArm.representative}
                    </p>
                  </div>
                </div>

                {/* Honest seam note */}
                {selectedArm.honest_seam && (
                  <div className="bg-slate-950 border border-slate-850 p-4 rounded-lg flex gap-3 items-start">
                    <Info className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                    <div className="space-y-1 text-left">
                      <span className="font-mono text-[9px] font-bold text-slate-400 uppercase tracking-widest block leading-none">
                        HONEST SEAM NOTE
                      </span>
                      <p className="text-[11px] sm:text-xs text-slate-300 leading-relaxed font-sans font-medium">
                        {selectedArm.honest_seam}
                      </p>
                    </div>
                  </div>
                )}

              </div>

              {/* Modal Footer Actions */}
              <div className="px-6 py-4 bg-slate-950 border-t border-slate-850 flex justify-end">
                <button
                  onClick={() => setExpandedArmId(null)}
                  className="px-4 py-2 bg-slate-900 border border-slate-800 rounded text-xs font-bold text-slate-300 hover:text-slate-100 hover:bg-slate-800 transition-all cursor-pointer"
                >
                  Close Specification
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
