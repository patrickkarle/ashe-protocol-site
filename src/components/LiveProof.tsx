/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, FileCode, Clipboard, Database, ShieldAlert, Cpu, Key, HelpCircle } from 'lucide-react';
import { useFlyout } from '../context/FlyoutContext';

const RECEIPT_SAMPLE_DATA = {
  "kind": "ashe-conformance-receipt",
  "formatVersion": "0.1.0",
  "implementation": { "name": "Continuum Kernel DM (Phase 3a)" },
  "protocol": { "name": "ASHE", "version": "ASHE-1.0" },
  "suite": { "name": "ashe-conformance", "version": "0.1.0-draft", "contractMajor": 0 },
  "claim": { "tiersClaimed": ["Core","Continuity"], "tiersTested": ["Core","Continuity"], "claimValid": true },
  "verification": { "verifiedDate": "2026-06-01", "verifiedBy": "patrickk", "host": "win32 node v22.19.0 x64", "runtimeMs": 2973 },
  "sampleModule": { "tier": "Core", "moduleId": "core.handshake", "title": "Core \u00a71 \u2014 Handshake (hello)", "totals": { "total": 5, "passed": 5, "failed": 0 } },
  "tierTotals": [ { "tier": "Core", "passed": 33, "total": 33 }, { "tier": "Continuity", "passed": 5, "total": 5 } ],
  "overallTotals": { "total": 38, "passed": 38, "failed": 0 },
  "integrity": { "canonicalizationAlg": "RFC8785/JCS", "contentHashAlg": "sha256", "contentHash": "b556b98e2e8ee99b369edb676d495ffcdb8ab4c5c03c6cc4d0c8ce49a7241855", "previousReceiptHash": null },
  "identitySignature": { "alg": "Ed25519", "sig": "3KTTdEP7jkpKPWdQXI0_aarYRRduHn8ILGUuBLK-TVLoqGmxjW6mM4ypzUkcGTctd0mOXwb4JtqxsRwTuDfVBA", "canonicalization": "RFC8785/JCS over receipt body excluding identitySignature and Layer 3+ fields" }
};

export default function LiveProof() {
  const [activeHoverField, setActiveHoverField] = useState<string | null>(null);
  const [copySuccess, setCopySuccess] = useState(false);
  const { openFlyout } = useFlyout();

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(JSON.stringify(RECEIPT_SAMPLE_DATA, null, 2))
      .then(() => {
        setCopySuccess(true);
        setTimeout(() => setCopySuccess(false), 2000);
      });
  };

  const openReceiptFlyout = () => {
    openFlyout({
      id: 'receipt-conformance-panel-full',
      type: 'receipt',
      title: 'Cryptographic Receipt Ledger Document',
      subtitle: 'Verified receipt-sample.json payload',
      tag: 'PROOF CANONICAL LEDGER',
      details: (
        <div className="space-y-4 text-left">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="font-mono text-[10px] text-slate-400 font-semibold block uppercase">
              NON-REPUDIABLE CONFORMANCE LEDGER METADATA
            </span>
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 bg-slate-950 px-2.5 py-1.5 rounded font-mono text-[10px] text-slate-300 hover:text-slate-100 hover:bg-slate-900 border border-slate-800 cursor-pointer transition-all font-semibold font-mono"
            >
              Copy JSON File
            </button>
          </div>
          <p className="text-xs text-slate-300 sm:text-sm">
            The full cryptographic session receipt represents absolute, non-repudiable proof of action boundaries.
          </p>
          <pre className="font-mono text-[11px] bg-slate-950 p-4 rounded-lg border border-slate-850 overflow-y-auto leading-relaxed max-h-[380px] text-slate-300">
            <code>{JSON.stringify(RECEIPT_SAMPLE_DATA, null, 2)}</code>
          </pre>
        </div>
      )
    });
  };

  return (
    <section id="proof" className="relative bg-slate-900 border-t border-slate-800 px-4 py-24 sm:px-6 lg:px-8">
      {/* Background soft ambient lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px)] bg-[size:4rem] opacity-20 pointer-events-none" />

      <div className="mx-auto max-w-6xl relative z-10 text-left">
        
        {/* Header Titles */}
        <div className="max-w-3xl mb-16">
          <p className="font-mono text-xs font-semibold tracking-wider text-sky-455 uppercase block mb-2">
            08 / STEP EIGHT &mdash; CRYPTO PROOF
          </p>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Cryptographic Audit Trail &mdash; Verifiable Session Receipt
          </h2>
          <p className="mt-4 font-sans text-sm sm:text-base text-slate-400 leading-relaxed">
            Verify the unforgeable cryptographic telemetry issued at the boundary of allowed dispatches. Click anywhere on the receipt panel to inspect raw signing structures.
          </p>
        </div>

        {/* Side-by-Side Interactive Panel */}
        <div 
          onClick={openReceiptFlyout}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch rounded-xl border border-slate-800 bg-slate-950/40 p-6 sm:p-8 backdrop-blur-md cursor-pointer group hover:border-[#3b82f6]/30 transition-all shadow-2xl relative"
        >
          {/* Top telemetry status */}
          <div className="absolute top-2 right-4 font-mono text-[9px] text-[#3b82f6] uppercase tracking-widest bg-[#3b82f6]/10 border border-[#3b82f6]/20 rounded px-1.5 py-0.5 select-none font-bold">
            Audit Conformance Verified
          </div>

          {/* Left Column: Raw Syntax-Highlighted JSON Map (7cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <span className="font-mono text-[10px] text-slate-550 block font-bold uppercase tracking-wider mb-3 select-none">
                Source Document: receipt-sample.json
              </span>

              {/* Simulated Editor Window */}
              <div className="bg-black/90 rounded-lg p-5 border border-slate-850 font-mono text-xs text-slate-350 leading-relaxed select-text space-y-3">
                
                {/* Meta block (kind, formatVersion, implementation, protocol, suite) */}
                <div 
                  onMouseEnter={() => setActiveHoverField('metadata')}
                  onMouseLeave={() => setActiveHoverField(null)}
                  className={`p-2 rounded border transition-all ${
                    activeHoverField === 'metadata' 
                      ? 'bg-sky-950/20 border-sky-500/30 text-sky-200' 
                      : 'border-transparent bg-transparent'
                  }`}
                >
                  <span className="text-sky-350 block font-bold mb-0.5">{"{"}</span>
                  <div className="pl-4 text-[11px] text-slate-405 space-y-0.5">
                    <div>{"\"kind\":"} <span className="text-emerald-300">"ashe-conformance-receipt"</span>,</div>
                    <div>{"\"formatVersion\":"} <span className="text-emerald-300">"0.1.0"</span>,</div>
                    <div>{"\"implementation\":"} {"{"} {"\"name\":"} <span className="text-emerald-200">"Continuum Kernel DM (Phase 3a)"</span> {"}"},</div>
                    <div>{"\"protocol\":"} {"{"} {"\"name\":"} <span className="text-emerald-300">"ASHE"</span>, {"\"version\":"} <span className="text-emerald-300">"ASHE-1.0"</span> {"}"},</div>
                    <div>{"\"suite\":"} {"{"} {"\"name\":"} <span className="text-emerald-300">"ashe-conformance"</span>, {"\"version\":"} <span className="text-emerald-300">"0.1.0-draft"</span>, {"\"contractMajor\":"} <span className="font-semibold text-amber-400">0</span> {"}"},</div>
                  </div>
                </div>

                {/* Claim block (claim, verification) */}
                <div 
                  onMouseEnter={() => setActiveHoverField('claim')}
                  onMouseLeave={() => setActiveHoverField(null)}
                  className={`p-2 rounded border transition-all ${
                    activeHoverField === 'claim' 
                      ? 'bg-indigo-950/20 border-indigo-500/30 text-indigo-200' 
                      : 'border-transparent bg-transparent'
                  }`}
                >
                  <div className="pl-4 text-[11px] text-slate-405 space-y-0.5">
                    <div>{"\"claim\":"} {"{"} {"\"tiersClaimed\":"} <span className="text-emerald-300">["Core","Continuity"]</span>, {"\"claimValid\":"} <span className="text-[#f472b6] font-bold">true</span> {"}"},</div>
                    <div>{"\"verification\":"} {"{"} {"\"verifiedDate\":"} <span className="text-emerald-200">"2026-06-01"</span>, {"\"verifiedBy\":"} <span className="text-emerald-300">"patrickk"</span>, {"\"runtimeMs\":"} <span className="font-semibold text-amber-400">2973</span> {"}"},</div>
                  </div>
                </div>

                {/* Integrity block */}
                <div 
                  onMouseEnter={() => setActiveHoverField('integrity')}
                  onMouseLeave={() => setActiveHoverField(null)}
                  className={`p-2 rounded border transition-all ${
                    activeHoverField === 'integrity' 
                      ? 'bg-amber-950/20 border-amber-500/30 text-amber-200' 
                      : 'border-transparent bg-transparent'
                  }`}
                >
                  <div className="pl-4 text-[11px] text-slate-405">
                    <div>{"\"integrity\":"} {"{"}</div>
                    <div className="pl-4 space-y-0.5">
                      <div>{"\"canonicalizationAlg\":"} <span className="text-emerald-300">"RFC8785/JCS"</span>,</div>
                      <div>{"\"contentHashAlg\":"} <span className="text-emerald-300">"sha256"</span>,</div>
                      <div className="break-all">{"\"contentHash\":"} <span className="text-emerald-300">"b556b98e2e8ee99b369edb676d495ffcdb8ab4c5c03c6cc4d0c8ce49a7241855"</span>,</div>
                    </div>
                    <div>{"}"},</div>
                  </div>
                </div>

                {/* Signature block */}
                <div 
                  onMouseEnter={() => setActiveHoverField('signature')}
                  onMouseLeave={() => setActiveHoverField(null)}
                  className={`p-2 rounded border transition-all ${
                    activeHoverField === 'signature' 
                      ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-200' 
                      : 'border-transparent bg-transparent'
                  }`}
                >
                  <div className="pl-4 text-[11px] text-slate-405">
                    <div>{"\"identitySignature\":"} {"{"}</div>
                    <div className="pl-4 space-y-0.5 break-all">
                      <div>{"\"alg\":"} <span className="text-emerald-300">"Ed25519"</span>,</div>
                      <div>{"\"sig\":"} <span className="text-emerald-300">"3KTTdEP7jkpKPWdQXI0_aarYRRduHn8ILGUuBLK-TVLoqGmxjW6mM4ypzUkcGTctd0mOXwb4JtqxsRwTuDfVBA"</span></div>
                    </div>
                    <div>{"}"}</div>
                    <span className="text-sky-350 block font-bold">{"}"}</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Instruction tooltip */}
            <span className="font-mono text-[9px] text-[#3b82f6] mt-4 block uppercase font-bold select-none">
              &bull; Hover individual keys on the left to trace cryptographic validating overlays.
            </span>
          </div>

          {/* Right Column: Visual Decoding Map Overlay (5cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-slate-850/60 pt-6 lg:pt-0 lg:pl-8">
            <div className="space-y-6">
              <span className="font-mono text-[10px] text-slate-550 block font-bold uppercase tracking-wider select-none">
                Cryptographic Signature Overlay Verification Map
              </span>

              {/* Hardware Decoding Map Diagram mockup */}
              <div className="space-y-3.5 select-none">
                
                {/* Overlay Node 1: Envelope Header */}
                <div className={`p-3.5 rounded-lg border leading-tight transition-all text-left ${
                  activeHoverField === 'metadata' 
                    ? 'bg-sky-950/20 border-sky-500/40 shadow-[0_0_12px_rgba(14,165,233,0.1)]' 
                    : 'bg-slate-900/30 border-slate-850'
                }`}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-mono text-[10px] font-bold uppercase text-slate-500">Node [01]</span>
                    <span className={`font-mono text-[8.5px] font-extrabold px-1.5 py-0.5 rounded ${
                      activeHoverField === 'metadata' ? 'bg-sky-500/10 text-sky-400' : 'bg-slate-950 text-slate-550'
                    }`}>MANIFEST_METADATA</span>
                  </div>
                  <h4 className="font-display text-xs font-bold text-slate-200">Protocol Manifest & Metadata</h4>
                  <p className="font-sans text-[11px] text-slate-400 mt-1">
                    Provides the formal metadata linking this conformance receipt to the ASHE Protocol v1.0 specifications and Phase 3a Continuum engine.
                  </p>
                </div>

                {/* Overlay Node 2: Session Handshake */}
                <div className={`p-3.5 rounded-lg border leading-tight transition-all text-left ${
                  activeHoverField === 'claim' 
                    ? 'bg-indigo-950/20 border-indigo-500/40 shadow-[0_0_12px_rgba(99,102,241,0.1)]' 
                    : 'bg-slate-900/30 border-slate-850'
                }`}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-mono text-[10px] font-bold uppercase text-slate-500">Node [02]</span>
                    <span className={`font-mono text-[8.5px] font-extrabold px-1.5 py-0.5 rounded ${
                      activeHoverField === 'claim' ? 'bg-indigo-500/10 text-indigo-400' : 'bg-slate-950 text-slate-550'
                    }`}>CLAIM_VERIFICATION</span>
                  </div>
                  <h4 className="font-display text-xs font-bold text-slate-200">Protocol Conformance Claim</h4>
                  <p className="font-sans text-[11px] text-slate-400 mt-1">
                    Core 33/33 + Continuity 5/5 = 38/38, claimValid true, verified 2026-06-01. (Host: win32 node v22.19.0 x64, by patrickk).
                  </p>
                </div>

                {/* Overlay Node 3: Payload Integrity Hash */}
                <div className={`p-3.5 rounded-lg border leading-tight transition-all text-left ${
                  activeHoverField === 'integrity' 
                    ? 'bg-amber-950/20 border-amber-500/40 shadow-[0_0_12px_rgba(245,158,11,0.1)]' 
                    : 'bg-slate-900/30 border-slate-850'
                }`}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-mono text-[10px] font-bold uppercase text-slate-500">Node [03]</span>
                    <span className={`font-mono text-[8.5px] font-extrabold px-1.5 py-0.5 rounded ${
                      activeHoverField === 'integrity' ? 'bg-amber-500/10 text-amber-400' : 'bg-slate-950 text-slate-550'
                    }`}>RFC8785_JCS_HASH</span>
                  </div>
                  <h4 className="font-display text-xs font-bold text-slate-200">RFC8785/JCS Integrity Hash</h4>
                  <p className="font-sans text-[11px] text-slate-400 mt-1">
                    content canonicalized via RFC8785/JCS, hashed with SHA-256 (contentHash: b556b98e2e8ee99b369edb676d495ffcdb8ab4c5c03c6cc4d0c8ce49a7241855).
                  </p>
                </div>

                {/* Overlay Node 4: Identity Signature */}
                <div className={`p-3.5 rounded-lg border leading-tight transition-all text-left ${
                  activeHoverField === 'signature' 
                    ? 'bg-emerald-950/20 border-emerald-500/40 shadow-[0_0_12px_rgba(16,185,129,0.1)]' 
                    : 'bg-slate-900/30 border-slate-850'
                }`}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-mono text-[10px] font-bold uppercase text-slate-500">Node [04]</span>
                    <span className={`font-mono text-[8.5px] font-extrabold px-1.5 py-0.5 rounded ${
                      activeHoverField === 'signature' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-slate-950 text-slate-550'
                    }`}>ED25519_SIG</span>
                  </div>
                  <h4 className="font-display text-xs font-bold text-slate-200">Layer 2 Software Signature</h4>
                  <p className="font-sans text-[11px] text-slate-400 mt-1">
                    software Ed25519 signature over the canonical body (ASHE Layer-2 internal signing, ADR-021) — unforgeable without the signing key. No hardware module is involved.
                  </p>
                </div>

              </div>
            </div>

            <button className="whitespace-nowrap inline-flex items-center gap-1.5 rounded mt-5 bg-blue-500 hover:bg-blue-400 text-slate-950 px-5 py-3 font-mono text-[10.5px] font-black tracking-wider uppercase transition-all select-none self-start sm:self-auto justify-center w-full">
              EXPAND FULL TELEMETRY DOSSIER
            </button>
          </div>

        </div>

        {/* Elegant Footer Caption Block */}
        <div className="mt-8 text-center font-mono text-[10px] text-slate-500 uppercase tracking-widest select-none">
          "Unforgeable cryptographic receipts guarantee total, non-repudiable accountability of downstream actions."
        </div>

      </div>
    </section>
  );
}
