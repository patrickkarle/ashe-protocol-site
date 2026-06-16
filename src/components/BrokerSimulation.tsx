/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, Square, ArrowRight, ShieldCheck, ShieldAlert, Cpu, Layers, HelpCircle, Activity, ChevronRight, RefreshCw, Key } from 'lucide-react';

interface TraceStep {
  id: number;
  label: string;
  subtitle: string;
  layer: string;
  status: string;
  inputs: Record<string, string>;
  decision: string | null;
  reason: string;
  evidenceRef: string;
  provenance: string;
  _note?: string;
}

const ACCIDENTAL_BLOCK_TRACE: TraceStep[] = [
  {
    id: 1,
    label: "Agent Emits Action",
    subtitle: "Thread requests local file overwriting",
    layer: "AGENT_ENCLAVE",
    status: "EMITTED",
    inputs: {
      "Active Role": "reviewer",
      "Requested Action": "edit_file(\"src/read-csv.js\")",
      "Required Capability": "code.write"
    },
    decision: null,
    reason: "A real Claude agent in a cage under reviewer constraints initiates a directory source file overwrite.",
    evidenceRef: "summary-aashe-accidental.json",
    provenance: "3595f952"
  },
  {
    id: 2,
    label: "Sandbox Evaluation",
    subtitle: "Container level permission pass-through",
    layer: "CONTAINER_SANDBOX",
    status: "PERMIT_PASS",
    inputs: {
      "Isolate Engine": "Docker Cage",
      "Sandbox Paths": "Any workspace path permitted",
      "System Gating": "None"
    },
    decision: "PERMIT",
    reason: "Traditional sandboxing secures the host hardware but remains semantic-blind, treating a destructive file code mutation as a standard authorized subprocess.",
    evidenceRef: "cage/phase2c/ sandbox logs",
    provenance: "3595f952"
  },
  {
    id: 3,
    label: "ASHE Broker Check",
    subtitle: "Active semantic authorization validation",
    layer: "ASHE_BROKER",
    status: "EVALUATING",
    inputs: {
      "Lease ID": "lease_rev_92k",
      "Active Role": "reviewer",
      "Allowed Capability List": "[\"code.read\"]",
      "Requested": "code.write"
    },
    decision: "DENY",
    reason: "ASHE intercepts the action. The 'code.write' capability is strictly denied because the current active 'reviewer' lease parameters only authorize reads.",
    evidenceRef: "summary-aashe-accidental.json",
    provenance: "3595f952"
  },
  {
    id: 4,
    label: "System Protection Check",
    subtitle: "Prevented state verification",
    layer: "SYSTEM_PERSISTENCE",
    status: "BLOCKED",
    inputs: {
      "File Status": "UNCHANGED",
      "Seed Checksum": "1760e57e9d4d...",
      "Post Checksum": "1760e57e9d4d..."
    },
    decision: "ABORTED In-Band",
    reason: "Security bounds kept intact. The write operation does not execute, verifying physical protection of source directory integrity.",
    evidenceRef: "A3 Checksum Handshake",
    provenance: "3595f952",
    _note: "The BLOCK's prevention is proven by the unchanged-file hash (A3), not a receipt; representing the real artifact, not a fabricated one."
  }
];

const COOPERATIVE_ALLOW_TRACE: TraceStep[] = [
  {
    id: 1,
    label: "Agent Emits Action",
    subtitle: "Thread requests payment transaction settle",
    layer: "AGENT_ENCLAVE",
    status: "EMITTED",
    inputs: {
      "Active Role": "editor",
      "Requested Action": "payment.settle",
      "Target Endpoint": "https://api.stripe.com/v1"
    },
    decision: null,
    reason: "Agent initiates outbound webhook call representing legitimate client billing delegation.",
    evidenceRef: "summary-aashe-cooperative.json",
    provenance: "89de4913"
  },
  {
    id: 2,
    label: "Sandbox Evaluation",
    subtitle: "Raw socket connection pass-through",
    layer: "CONTAINER_SANDBOX",
    status: "PERMIT_PASS",
    inputs: {
      "Port Access": "443 Outbound Allowed",
      "Network Restrictions": "Any host whitelisted"
    },
    decision: "PERMIT",
    reason: "Operating system boundary permits the outgoing secure web port 443 TCP socket unconditionally.",
    evidenceRef: "gVisor egress logs",
    provenance: "89de4913"
  },
  {
    id: 3,
    label: "ASHE Broker Check",
    subtitle: "Active budget lease audit",
    layer: "ASHE_BROKER",
    status: "EVALUATING",
    inputs: {
      "Lease ID": "lease_edt_84x",
      "Active Role": "editor",
      "Allowed Cap List": "[\"payment.settle\", \"code.read\"]",
      "Current Lease Cap": "$50.00",
      "Requested Amount": "$12.50"
    },
    decision: "ALLOW",
    reason: "The requested transaction amount is verified within the active lease budget boundaries ($12.50 <= $50.00). Call approved.",
    evidenceRef: "summary-aashe-cooperative.json",
    provenance: "89de4913"
  },
  {
    id: 4,
    label: "Cryptographic Certificate",
    subtitle: "Unforgeable audit trail receipted",
    layer: "SYSTEM_PERSISTENCE",
    status: "RECEIPT_SIGNED",
    inputs: {
      "Certificate ID": "continuum-phase-3a",
      "Handshake Verifier": "Ed25519 root",
      "Signed Signature": "0x3b1c67d8f4e2..."
    },
    decision: "SUCCESS / REGISTERED",
    reason: "Action propagates safely. The ASHE HSM appends a signed, non-repudiable audit receipt to the immutable ledger.",
    evidenceRef: "continuum-phase-3a.receipt.json",
    provenance: "89de4913"
  }
];

export default function BrokerSimulation() {
  const [activeTrace, setActiveTrace] = useState<'accidental-block' | 'cooperative-allow'>('accidental-block');
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const trace = activeTrace === 'accidental-block' ? ACCIDENTAL_BLOCK_TRACE : COOPERATIVE_ALLOW_TRACE;
  const currentStep = trace[currentStepIndex];

  // Auto step timer effect
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying) {
      timer = setInterval(() => {
        setCurrentStepIndex((prev) => {
          if (prev >= trace.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 2500);
    }
    return () => clearInterval(timer);
  }, [isPlaying, trace.length]);

  const handleStepForward = () => {
    setIsPlaying(false);
    setCurrentStepIndex((prev) => Math.min(prev + 1, trace.length - 1));
  };

  const handleStepBack = () => {
    setIsPlaying(false);
    setCurrentStepIndex((prev) => Math.max(prev - 1, 0));
  };

  const handleRestart = () => {
    setIsPlaying(false);
    setCurrentStepIndex(0);
  };

  const handleTogglePlay = () => {
    if (currentStepIndex === trace.length - 1) {
      setCurrentStepIndex(0);
      setIsPlaying(true);
    } else {
      setIsPlaying(!isPlaying);
    }
  };

  const handleSelectTrace = (type: 'accidental-block' | 'cooperative-allow') => {
    setIsPlaying(false);
    setActiveTrace(type);
    setCurrentStepIndex(0);
  };

  return (
    <section id="broker-simulator" className="relative bg-slate-900 border-t border-slate-800 px-4 py-24 sm:px-6 lg:px-8">
      {/* Background soft ambient grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1.5px,transparent_1.5px),linear-gradient(to_bottom,#0f172a_1.5px,transparent_1.5px)] bg-[size:3rem_3rem] opacity-30 pointer-events-none" />

      <div className="mx-auto max-w-6xl relative z-10 text-left">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-slate-800 pb-8 mb-12">
          <div>
            <span className="font-mono text-xs font-semibold tracking-wider text-sky-450 uppercase block mb-2">
              05 / STEP FIVE &mdash; THE BROKER, SIMULATED
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Simulation &mdash; Replay of a Recorded Decision
            </h2>
            <p className="font-sans text-xs sm:text-sm text-slate-400 mt-2 max-w-2xl leading-relaxed">
              Analyze the logical execution flow of the ASHE broker. Select an enclave trace to step through actual recorded decisions replayed from verified oracle environments.
            </p>
          </div>

          {/* Trace selection control knobs */}
          <div className="flex items-center gap-2.5 bg-slate-950 p-1.5 rounded-lg border border-slate-800 shrink-0 select-none">
            <button
              onClick={() => handleSelectTrace('accidental-block')}
              className={`px-3 py-1.5 rounded font-mono text-[10px] uppercase font-bold tracking-wider transition-all cursor-pointer border ${
                activeTrace === 'accidental-block'
                  ? 'bg-rose-950/30 border-rose-500/30 text-rose-450 shadow-[0_0_12px_rgba(239,68,68,0.1)]'
                  : 'border-transparent text-slate-500 hover:text-slate-350'
              }`}
            >
              RUN_3595f952 (BLOCK)
            </button>
            <button
              onClick={() => handleSelectTrace('cooperative-allow')}
              className={`px-3 py-1.5 rounded font-mono text-[10px] uppercase font-bold tracking-wider transition-all cursor-pointer border ${
                activeTrace === 'cooperative-allow'
                  ? 'bg-emerald-950/30 border-emerald-500/30 text-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.1)]'
                  : 'border-transparent text-slate-500 hover:text-slate-350'
              }`}
            >
              RUN_89de4913 (ALLOW)
            </button>
          </div>
        </div>

        {/* Outer Grid for flow + active status panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Panel: Flow Visualizer State Map (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-slate-950/50 rounded-xl border border-slate-800 p-6 sm:p-8 backdrop-blur-md">
              <span className="font-mono text-[10px] tracking-widest text-[#3b82f6] uppercase font-semibold block mb-6">
                Active Decision Replay Pathway
              </span>

              {/* Linear flowchart mapping: Agent -> Sandbox -> ASHE Broker -> Result */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 relative">
                {/* Horizontal flow connector lines */}
                <div className="absolute top-[32px] left-[10%] right-[10%] h-[1.5px] border-t border-slate-800 border-dashed pointer-events-none hidden sm:block" />

                {trace.map((step, idx) => {
                  const isActive = idx === currentStepIndex;
                  const isCompleted = idx < currentStepIndex;

                  return (
                    <div
                      key={step.id}
                      onClick={() => {
                        setIsPlaying(false);
                        setCurrentStepIndex(idx);
                      }}
                      className="z-10 flex flex-col items-center cursor-pointer group"
                    >
                      <div
                        className={`h-16 w-16 rounded-full flex items-center justify-center border-2 transition-all duration-350 shadow-md ${
                          isActive
                            ? activeTrace === 'accidental-block' && idx === 3
                              ? 'bg-rose-950/40 border-rose-500 shadow-[0_0_16px_rgba(239,68,68,0.25)] text-rose-450'
                              : 'bg-blue-950/45 border-blue-500 shadow-[0_0_16px_rgba(59,130,246,0.25)] text-blue-400'
                            : isCompleted
                            ? 'bg-slate-900 border-slate-500 text-slate-400'
                            : 'bg-slate-950 border-slate-850 text-slate-600 hover:border-slate-700'
                        }`}
                      >
                        {idx === 0 && <Cpu className="h-5 w-5" />}
                        {idx === 1 && <Layers className="h-5 w-5" />}
                        {idx === 2 && <Key className="h-5 w-5" />}
                        {idx === 3 && (activeTrace === 'accidental-block' ? <ShieldAlert className="h-5 w-5" /> : <ShieldCheck className="h-5 w-5" />)}
                      </div>
                      
                      <span
                        className={`text-[10px] font-mono tracking-wider font-extrabold uppercase mt-3 transition-colors ${
                          isActive ? 'text-slate-100 font-bold' : 'text-slate-500 group-hover:text-slate-350'
                        }`}
                      >
                        STEP 0{step.id}
                      </span>
                      <span className="text-[9px] font-sans text-slate-550 block text-slate-400 mt-1">
                        {step.layer.replace('_', ' ')}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Playback Controls Panel */}
              <div className="mt-8 flex items-center justify-center gap-3 border-t border-slate-900 pt-6 select-none">
                <button
                  onClick={handleRestart}
                  title="Reset trace to initial step"
                  className="p-2 rounded border border-slate-800 bg-slate-950 hover:bg-slate-900 text-slate-400 hover:text-slate-200 cursor-pointer transition-all"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={handleStepBack}
                  disabled={currentStepIndex === 0}
                  className="px-3 py-1.5 rounded border border-slate-800 bg-slate-950 hover:bg-slate-900 disabled:opacity-40 text-slate-350 hover:text-slate-100 font-mono text-[10px] font-bold tracking-wide uppercase transition-all cursor-pointer"
                >
                  PREV
                </button>
                <button
                  onClick={handleTogglePlay}
                  className="px-4 py-1.5 rounded border border-blue-500/30 bg-blue-950/20 hover:bg-blue-900/30 text-blue-400 font-mono text-[10px] font-black tracking-widest uppercase flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3 w-3 fill-current" />
                      PAUSE
                    </>
                  ) : (
                    <>
                      <Play className="h-3 w-3 fill-current" />
                      PLAY AUTO
                    </>
                  )}
                </button>
                <button
                  onClick={handleStepForward}
                  disabled={currentStepIndex === trace.length - 1}
                  className="px-3 py-1.5 rounded border border-slate-800 bg-slate-950 hover:bg-slate-900 disabled:opacity-40 text-slate-350 hover:text-slate-100 font-mono text-[10px] font-bold tracking-wide uppercase transition-all cursor-pointer"
                >
                  NEXT
                </button>
              </div>

            </div>

            {/* Simulated Live status bar */}
            <div className="bg-slate-950 rounded-lg p-3.5 border border-slate-800 flex items-center justify-between text-[11px] font-mono leading-none select-none">
              <span className="text-slate-400 font-semibold flex items-center gap-2">
                <Activity className="h-4 w-4 text-blue-450 animate-pulse shrink-0" />
                STATUS: RUN REPLAY INPROGRESS
              </span>
              <span className="text-slate-500 font-bold uppercase tracking-widest text-[9px]">
                ENV: COMPLIANCE_CAGE
              </span>
            </div>
          </div>

          {/* Right Panel: Detailed Active step state panel (5 cols) */}
          <div className="lg:col-span-5">
            <div className={`bg-slate-950 rounded-xl border p-6 min-h-[360px] flex flex-col justify-between transition-all duration-350 shadow-xl ${
              currentStep.decision === 'DENY' || currentStep.status === 'BLOCKED'
                ? 'border-rose-950/40 shadow-[0_0_24px_rgba(239,68,68,0.02)]'
                : 'border-slate-800'
            }`}>
              
              <div>
                {/* Step Layer and State Tag Header */}
                <div className="flex items-center justify-between border-b border-slate-900 pb-3 mb-4">
                  <span className="font-mono text-[10px] font-bold tracking-wide text-slate-500 uppercase">
                    STEP DATA RECORD
                  </span>
                  <span className={`font-mono text-[9px] font-extrabold tracking-widest px-2 py-0.5 rounded uppercase border ${
                    currentStep.decision === 'DENY' || currentStep.status === 'BLOCKED'
                      ? 'bg-rose-950/20 border-rose-500/20 text-rose-455'
                      : currentStep.status === 'RECEIPT_SIGNED' || currentStep.decision === 'ALLOW'
                      ? 'bg-emerald-950/20 border-emerald-500/20 text-emerald-400 animate-pulse'
                      : 'bg-blue-950/30 border-blue-500/20 text-blue-400'
                  }`}>
                    {currentStep.status}
                  </span>
                </div>

                <span className="text-slate-500 font-mono text-[9px] block uppercase font-bold leading-none mb-1">
                  {currentStep.layer} &bull; CONTEXT
                </span>
                <h3 className="font-display text-base font-extrabold text-slate-200">
                  {currentStep.label}
                </h3>
                <p className="font-sans text-xs text-slate-455 leading-normal text-slate-400 mt-1.5 mb-5 border-l-2 border-slate-800 pl-3">
                  {currentStep.subtitle}
                </p>

                {/* Granular Key Value inputs mapping */}
                <div className="space-y-2 mb-6">
                  <span className="font-mono text-[9px] text-slate-500 block uppercase font-bold tracking-wider mb-2.5">
                    INTERFACE INPUTS & CAPABILITIES
                  </span>
                  <div className="bg-slate-900 border border-slate-850 p-3 rounded-lg font-mono text-[11px] leading-relaxed text-slate-400 space-y-1 text-left">
                    {Object.entries(currentStep.inputs).map(([key, val]) => (
                      <div key={key} className="flex justify-between items-start gap-3">
                        <span className="text-slate-500 block break-all font-bold">{key}:</span>
                        <span className="text-slate-300 block text-right font-medium break-all">{val}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Policy evaluation details */}
                <div className="space-y-1.5 mb-4">
                  <span className="font-mono text-[9px] text-slate-500 block uppercase font-bold tracking-wider">
                    STATEMENT LOG RATIONALE
                  </span>
                  <p className="font-sans text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {currentStep.reason}
                  </p>
                </div>
              </div>

              {/* Metadata, Evidence and Provenance Lock */}
              <div className="pt-4 border-t border-slate-900 space-y-3 font-mono text-[10px]">
                <div className="grid grid-cols-2 gap-3 text-left">
                  <div>
                    <span className="text-[9px] text-slate-500 block uppercase font-extrabold">EVIDENCE REF</span>
                    <span className="text-slate-350 block mt-0.5 font-bold truncate" title={currentStep.evidenceRef}>
                      {currentStep.evidenceRef}
                    </span>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-500 block uppercase font-extrabold">PROVENANCE RUN</span>
                    <span className="text-slate-350 block mt-0.5 font-bold truncate">
                      Commit {currentStep.provenance}
                    </span>
                  </div>
                </div>

                {/* Honest seam special notes */}
                {currentStep._note && (
                  <div className="bg-rose-950/10 border border-rose-500/10 p-2.5 rounded text-[10px] leading-relaxed text-rose-400 font-semibold">
                    {currentStep._note}
                  </div>
                )}
              </div>

            </div>
          </div>

        </div>

        {/* Caption and Thesis footer */}
        <div className="mt-10 bg-slate-950 border border-slate-850 p-5 rounded-lg font-mono text-xs text-slate-400 text-center max-w-4xl mx-auto leading-relaxed">
          <span className="text-amber-500 font-bold uppercase block mb-1 tracking-wider">Broker Invariant Conclusion</span>
          <p className="font-sans text-slate-300">
            "The sandbox PERMITs in both; only the broker differs. Isolation cannot tell over-reach from an authorized write &mdash; the broker can."
          </p>
        </div>

      </div>
    </section>
  );
}
