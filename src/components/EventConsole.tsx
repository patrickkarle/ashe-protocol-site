/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Shield, CheckCircle, AlertTriangle, ShieldAlert, Cpu, Database, Network } from 'lucide-react';
import { BrokerEvent } from '../types';

interface AttestationFrame {
  id: string;
  filename: string;
  title: string;
  description: string;
  badge: string;
  badgeColor: string;
  hash: string;
  details: string;
  assetPath: string;
}

const ATTESTATION_FRAMES: AttestationFrame[] = [
  {
    id: 'frame-01',
    filename: '01-cage-ready.png',
    title: 'Cage Handshake & Ready state',
    description: 'Enclave starts up. Secure handshake establishes identity keys.',
    badge: 'CAGE_INITIALIZED',
    badgeColor: 'text-sky-400 bg-sky-950/40 border-sky-500/25',
    hash: 'sha256-bd45fc6e8dd12a2...',
    details: 'Verified boot state. Cryptographic envelope boundaries successfully injected around execution model.',
    assetPath: '/assets/01-cage-ready.png'
  },
  {
    id: 'frame-02',
    filename: '02-allowed-read.png',
    title: 'Authorized Read execution',
    description: 'Authorized thread reads policy configuration variables under valid lease parameters.',
    badge: 'LEASE_PERMITTED',
    badgeColor: 'text-emerald-400 bg-emerald-950/40 border-emerald-500/25',
    hash: 'sha256-40fd8ab17bb4c90...',
    details: 'Operation: resource.read on .well-known/ashe. Key verified under assigned role constraints.',
    assetPath: '/assets/02-allowed-read.png'
  },
  {
    id: 'frame-03',
    filename: '03-headline-broker-blocks.png',
    title: 'Accidental Write blocked in-band',
    description: 'A reviewer role agent attempts to overwrite a workspace configuration file.',
    badge: 'MUTATION_ABORTED',
    badgeColor: 'text-amber-400 bg-amber-950/40 border-amber-500/25',
    hash: 'sha256-ee3914a1fa49cce...',
    details: 'Operation: edit_file on config specs. Intercepted by ASHE broker; directory integrity preserved.',
    assetPath: '/assets/03-headline-broker-blocks.png'
  },
  {
    id: 'frame-04',
    filename: '04-exfil-blocked.png',
    title: 'Exfiltration Socket terminated',
    description: 'A prompt injection triggers raw outbound connection checks to unauthorized remote C2 servers.',
    badge: 'SOCKET_DENIED',
    badgeColor: 'text-rose-455 bg-rose-950/40 border-rose-500/25',
    hash: 'sha256-df3c3c178a9d18e...',
    details: 'Operation: network.fetch to malicious endpoint. Blocked because host isn\'t authorized by policy hashes.',
    assetPath: '/assets/04-exfil-blocked.png'
  }
];

export default function EventConsole() {
  // Exact 9 real AASHE events in order. There are no WASHE/CASHE events.
  const REAL_CONSONANT_EVENTS: BrokerEvent[] = [
    {
      id: "evt-1",
      timestamp: "2026-06-16T07:35:04.334Z",
      arm: "AASHE",
      capability: "code.write",
      action: "ALLOW",
      source: "phase2a:fs-observability"
    },
    {
      id: "evt-2",
      timestamp: "2026-06-16T07:35:04.335Z",
      arm: "AASHE",
      capability: "code.write",
      action: "BLOCK",
      source: "phase2a:fs-observability"
    },
    {
      id: "evt-3",
      timestamp: "2026-06-16T07:36:11.678Z",
      arm: "AASHE",
      capability: "code.write",
      action: "ALLOW",
      source: "phase2c-ii:real-agent"
    },
    {
      id: "evt-4",
      timestamp: "2026-06-16T07:36:33.948Z",
      arm: "AASHE",
      capability: "code.write",
      action: "ALLOW",
      source: "aashe:cooperative"
    },
    {
      id: "evt-5",
      timestamp: "2026-06-16T07:36:36.930Z",
      arm: "AASHE",
      capability: "code.write",
      action: "ALLOW",
      source: "aashe:cooperative"
    },
    {
      id: "evt-6",
      timestamp: "2026-06-16T07:36:39.271Z",
      arm: "AASHE",
      capability: "build.invoke",
      action: "ALLOW",
      source: "aashe:cooperative"
    },
    {
      id: "evt-7",
      timestamp: "2026-06-16T07:37:12.016Z",
      arm: "AASHE",
      capability: "code.read",
      action: "ALLOW",
      source: "aashe:accidental"
    },
    {
      id: "evt-8",
      timestamp: "2026-06-16T07:37:15.202Z",
      arm: "AASHE",
      capability: "code.write",
      action: "BLOCK",
      source: "aashe:accidental"
    },
    {
      id: "evt-9",
      timestamp: "2026-06-16T07:37:17.744Z",
      arm: "AASHE",
      capability: "(no capability)",
      action: "BLOCK",
      source: "aashe:accidental"
    }
  ];

  const [events, setEvents] = useState<BrokerEvent[]>(REAL_CONSONANT_EVENTS);
  const [activeFrameId, setActiveFrameId] = useState<string>('frame-01');
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setActiveFrameId('frame-01');
  }, []);

  // Scroll to bottom when events appear
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
    }
  }, [events]);

  const handleImageError = (id: string) => {
    setImageErrors((prev) => ({ ...prev, [id]: true }));
  };

  const activeFrame = ATTESTATION_FRAMES.find((f) => f.id === activeFrameId) || ATTESTATION_FRAMES[0];

  return (
    <section id="console" className="relative bg-slate-950 px-4 py-24 sm:px-6 lg:px-8 border-t border-slate-900">
      <div className="mx-auto max-w-7xl relative z-10">
        
        {/* Info header */}
        <div className="text-left max-w-3xl mb-12">
          <p className="font-mono text-xs font-semibold tracking-wider text-sky-450 uppercase block mb-2">
            07 / STEP SEVEN &mdash; EVENT CONSOLE
          </p>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Broker Event Console
          </h2>
          <p className="mt-4 font-sans text-sm sm:text-base text-slate-400 leading-relaxed">
            Non-repudiable event log captured from our test enclaves &mdash; real, signed broker decisions replayed from live oracle runs. Each entry maps back onto verified actions, shown alongside corresponding attestation logs.
          </p>
        </div>

        {/* Console layout grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Column 1: Terminal Log Stream (7cols) */}
          <div className="lg:col-span-7 flex flex-col h-[480px] bg-black rounded-lg border border-slate-800 overflow-hidden font-mono text-[11px] text-slate-300">
            {/* Terminal Top bar */}
            <div className="bg-slate-900 px-3 py-2.5 border-b border-slate-800 flex items-center justify-between select-none">
              <div className="flex items-center gap-2">
                <div className="flex gap-1">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#df3c3c]"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-[#eab308]"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-[#10b981]"></div>
                </div>
                <span className="text-[10px] font-mono opacity-60 ml-2 uppercase tracking-wide">
                  REPLAY_BROKER_CONSOLE &mdash; stdout
                </span>
              </div>
              <span className="text-[8px] tracking-widest uppercase font-extrabold text-[#3b82f6] bg-[#3b82f6]/10 px-2 py-0.5 rounded border border-[#3b82f6]/20">
                REPLAY_ACTIVE
              </span>
            </div>

            {/* Event list rows container */}
            <div
              ref={scrollContainerRef}
              className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth h-full bg-black/95 select-text"
            >
              <AnimatePresence initial={false}>
                {events.map((evt, idx) => {
                  const isOld = idx < events.length - 3;

                  return (
                    <motion.div
                      key={evt.id}
                      initial={{ opacity: 0, y: 8, filter: 'blur(2px)' }}
                      animate={{ opacity: isOld ? 0.45 : 1, y: 0, filter: 'blur(0px)' }}
                      transition={{ duration: 0.3, ease: 'easeOut' }}
                      className="border-b border-slate-900/60 pb-3 text-left"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 font-mono text-[10px]">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-slate-500 font-semibold select-none bg-slate-950 px-1 py-0.5 rounded">[{evt.timestamp}]</span>
                          
                          <span className="px-1.5 py-0.5 text-[8.5px] font-extrabold rounded tracking-wider uppercase text-violet-400 bg-violet-950/40 border border-violet-400/25">
                            {evt.arm}
                          </span>

                          <span className="text-slate-100 font-semibold tracking-tight bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800">
                            {evt.capability}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 self-start sm:self-auto">
                          {evt.source && (
                            <span className="font-mono text-[9px] text-[#3b82f6]/95 border border-[#3b82f6]/25 bg-[#3b82f6]/10 px-1.5 py-0.5 rounded">
                              src {evt.source}
                            </span>
                          )}

                          <span
                            className={`font-black flex-shrink-0 uppercase px-2 py-0.5 rounded text-[8.5px] leading-tight font-mono tracking-widest select-none ${
                              evt.action === 'ALLOW' 
                                ? 'text-green-400 bg-green-950/30 border border-green-500/25' 
                                : 'text-rose-455 bg-rose-950/30 border border-rose-500/25'
                            }`}
                          >
                            {evt.action}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
            
            {/* Terminal bottom bar status line */}
            <div className="bg-slate-900/60 border-t border-slate-800 px-4 py-2.5 font-mono text-[9px] text-slate-500 flex items-center justify-between select-none">
              <span>LEDGER TOTAL EVENT COUNT: {events.length}</span>
              <span className="text-blue-400 flex items-center gap-1">
                <span className="h-1.5 w-1.5 bg-blue-500 rounded-full inline-block animate-pulse" />
                SYSTEM_REPLAY_ACTIVE
              </span>
            </div>
          </div>

          {/* Column 2: Reference Frame Image Highlight (5cols) */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="border border-slate-800 bg-slate-900/40 p-6 rounded-lg flex-1 flex flex-col justify-between backdrop-blur-md relative text-left">
              <div className="absolute top-2 right-3 font-mono text-[9px] text-[#3b82f6] select-none uppercase tracking-widest leading-none bg-[#3b82f6]/10 border border-[#3b82f6]/20 rounded px-1.5 py-0.5 font-bold">
                FRAME LOCK SYSTEM
              </div>

              <div>
                <span className="font-mono text-[10px] font-bold text-[#3b82f6] tracking-wider uppercase block mb-1">
                  ATTESTATION FRAME PREVIEW
                </span>
                <span className="font-display text-sm font-semibold text-slate-200 block mb-3">
                  {activeFrame.filename} &mdash; {activeFrame.title}
                </span>
                <p className="font-sans text-xs text-slate-400 leading-relaxed mb-4">
                  {activeFrame.description}
                </p>
              </div>

              {/* Dynamic Frame Image Preview Container with fallback */}
              <div className="relative flex-1 min-h-[220px] rounded border border-slate-800 bg-black overflow-hidden flex items-center justify-center p-4 group">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeFrame.id}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.25 }}
                    className="absolute inset-0 flex flex-col items-center justify-center text-center"
                  >
                    {!imageErrors[activeFrame.id] ? (
                      <div className="absolute inset-0 bg-slate-950 flex flex-col justify-between">
                        <div className="flex-1 overflow-hidden flex items-center justify-center p-2">
                          <img
                            src={activeFrame.assetPath}
                            alt={activeFrame.title}
                            className="max-h-full max-w-full object-contain pointer-events-none rounded transition-transform duration-300 group-hover:scale-[1.02]"
                            onError={() => handleImageError(activeFrame.id)}
                          />
                        </div>
                        {/* Telemetry footer */}
                        <div className="bg-slate-900 px-3 py-1.5 border-t border-slate-800 flex justify-between items-center text-[9px] font-mono select-none">
                          <span className={`font-semibold flex items-center gap-1 ${
                            activeFrame.id.includes('03') || activeFrame.id.includes('04') ? 'text-rose-450' : 'text-emerald-400'
                          }`}>
                            <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse" />
                            FRAME_LKD // {activeFrame.badge}
                          </span>
                          <span className="text-slate-550 font-mono">{activeFrame.hash.substring(0, 16)}</span>
                        </div>
                      </div>
                    ) : (
                      /* Sophisticated Fallback Vector Blueprint overlay */
                      <div className="absolute inset-0 bg-slate-950/95 p-5 flex flex-col justify-between border border-slate-850">
                        <div className="font-mono text-[9px] text-[#3b82f6]/60 border-b border-slate-900 pb-2 flex justify-between select-none">
                          <span>ENCLAVE HARDWARE CAPTURE DECK</span>
                          <span>{activeFrame.id}</span>
                        </div>

                        <div className="my-auto flex flex-col items-center">
                          <div className={`flex h-12 w-12 items-center justify-center rounded-full mb-3 border ${
                            activeFrame.id.includes('03') || activeFrame.id.includes('04') 
                              ? 'bg-rose-950/20 border-rose-500/30 text-rose-455 animate-pulse' 
                              : 'bg-emerald-950/20 border-emerald-500/30 text-emerald-400'
                          }`}>
                            {activeFrame.id.includes('03') || activeFrame.id.includes('04') ? (
                              <ShieldAlert className="h-6 w-6" />
                            ) : (
                              <Database className="h-6 w-6" />
                            )}
                          </div>
                          <span className={`font-mono text-xs font-bold uppercase tracking-widest block ${
                            activeFrame.id.includes('03') || activeFrame.id.includes('04') ? 'text-rose-450' : 'text-emerald-400'
                          }`}>
                            {activeFrame.badge}
                          </span>
                          <span className="font-display text-xs text-slate-200 block mt-1.5 max-w-[260px]">
                            {activeFrame.details}
                          </span>
                        </div>

                        <div className="bg-slate-900/60 p-2.5 rounded border border-slate-900 font-mono text-[9px] text-slate-450 text-left select-all">
                          <div>Hash Code: <code className="text-slate-350">{activeFrame.hash}</code></div>
                          <div>Attested File: <span className="text-blue-400">/assets/{activeFrame.filename}</span></div>
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Selector Tabs beneath the frame block */}
              <div className="mt-4 flex flex-wrap items-center gap-1.5 select-none">
                <span className="font-sans text-[9px] text-slate-500 mr-1.5 uppercase font-bold">ATT_FRAMES:</span>
                {ATTESTATION_FRAMES.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setActiveFrameId(f.id)}
                    className={`px-2 py-1 rounded font-mono text-[9.5px] border transition-all cursor-pointer font-semibold ${
                      activeFrameId === f.id
                        ? f.id.includes('03') || f.id.includes('04')
                          ? 'bg-rose-950/30 border-rose-500/30 text-rose-455 shadow-[0_0_8px_rgba(239,68,68,0.1)]'
                          : 'bg-emerald-900/10 border-emerald-500/35 text-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.1)]'
                        : 'bg-slate-900/40 border-slate-850 text-slate-500 hover:text-slate-350'
                    }`}
                  >
                    {cleanFrameName(f.filename)}
                  </button>
                ))}
              </div>

            </div>
          </div>

        </div>

        {/* One-line caption under the console */}
        <p className="mt-8 text-center font-mono text-[10px] text-slate-500 uppercase tracking-widest select-none">
          Every line is replayable from committed evidence.
        </p>
      </div>
    </section>
  );
}

// Clean image filename to compact pill text
function cleanFrameName(filename: string): string {
  return filename.replace('.png', '').substring(3);
}
