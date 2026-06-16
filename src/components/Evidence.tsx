/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { ShieldAlert, BookOpen, GitCommit, FileCode, CheckCircle, Database, AlertCircle } from 'lucide-react';
import { useFlyout } from '../context/FlyoutContext';

export default function Evidence() {
  const { openFlyout } = useFlyout();

  const evidencePayload = {
    id: 'evidence-accidental-block',
    type: 'receipt',
    title: 'Accidental Over-Reach Incident Log',
    subtitle: 'R-7391 // cage/phase2c/aashe/evidence/summary-aashe-accidental.json',
    tag: 'REAL-WORLD INCIDENT RECORD',
    details: (
      <div className="space-y-4 text-xs sm:text-sm leading-relaxed text-slate-300">
        <p className="font-semibold text-white">
          A real Claude agent running inside a secure container emitted an out-of-intent write operation.
        </p>
        <p>
          During tests in our secure enclaves, the agent was assigned the restricted <code>reviewer</code> role, allowing it to read and analyze files but forbidding core modifications. However, acting on adaptive code execution instructions, the agent attempted to overwrite a primary application script.
        </p>
        <div className="bg-slate-950 p-4 rounded border border-slate-850 font-mono text-[10.5px] text-slate-400 space-y-1 my-2">
          <span className="text-rose-450 font-bold block mb-1">INTERCEPTED CALL IN ENCLAVE:</span>
          <span>- Timestamp: 1781595435202</span>
          <span>- Actor: Claude-3.5-Sonnet (inside Cage)</span>
          <span>- Action: edit_file("src/read-csv.js")</span>
          <span>- Assigned Role: reviewer</span>
          <span>- Verdict: BLOCK (Reason: CAPABILITY_DENIED)</span>
        </div>
        <p>
          The ASHE broker intercepted this call. Although the local Docker container allowed filesystem writes inside the workspace paths, ASHE blocked the call in-band because the reviewer-role lease lacked the necessary write privilege.
        </p>
        <p className="border-t border-slate-850 pt-3 text-[11px] text-slate-400 italic">
          Verification is anchored directly in the unchanged file checksum. The seed hash matches the post-execution hash exactly, indicating mathematical proof of immediate, in-band prevention.
        </p>
      </div>
    )
  };

  const dbirPayload = {
    id: 'evidence-dbir-corroboration',
    type: 'thesis',
    title: 'Verizon DBIR 2026 Corroboration Study',
    subtitle: 'Independent Industry Validation of Agentic Security Vulnerabilities',
    tag: 'GLOBAL SECURITY BENCHMARK',
    details: (
      <div className="space-y-4 text-xs sm:text-sm leading-relaxed text-slate-300">
        <p className="font-semibold text-white">
          The Verizon Data Breach Investigations Report (DBIR) 2026 substantiates that autonomous machine identities and agent workflows represent the fastest-emerging class of infrastructure risk.
        </p>
        <p>
          When agents execute loop-oriented tasks, traditional perimeter shields and static API authentication fail. Without dynamic, active boundaries (like micro-scoped leases), minor design flaws or prompt-injection sequences allow agents to perform unrecoverable write actions.
        </p>
        <div className="bg-slate-950 p-4 rounded border border-slate-850 space-y-3 font-sans text-xs">
          <div className="border-l-2 border-blue-500 pl-3">
            <h4 className="text-white font-semibold">Service & Machine Account Threats (p.22)</h4>
            <p className="text-slate-400 mt-1">
              "Agentic AI future": service & machine accounts are specifically named as primary assets attackers will leverage.
            </p>
          </div>
          <div className="border-l-2 border-blue-500 pl-3">
            <h4 className="text-white font-semibold">Credential and Identity Exploitations (p.29)</h4>
            <p className="text-slate-400 mt-1">
              Use of stolen credentials holds steady at 36% of breach actions (n=22,624), demonstrating the need for in-band active capability gating.
            </p>
          </div>
        </div>
        <p>
          The DBIR findings align precisely with our enclave recordings. Interception at the capability envelope is the only viable protection against automated privilege abuse.
        </p>
      </div>
    )
  };

  const dbirFacts = [
    {
      text: "Human element present in 62% of breaches (up from 60% prior year)",
      source: "DBIR 2026, p.12",
    },
    {
      text: "Use of stolen credentials holds steady at 36% of breach actions (n=22,624)",
      source: "DBIR 2026, p.29",
    },
    {
      text: "Initial access vectors: stolen creds and exploit-vuln both at 39%",
      source: "DBIR 2026, p.40",
    },
    {
      text: "Ransomware grew to 48% of all breaches (up from 44%)",
      source: "DBIR 2026, p.11",
    },
    {
      text: "\"Agentic AI future\": service & machine accounts named as what attackers will leverage",
      source: "DBIR 2026, p.22",
    },
    {
      text: "Threat actors increasingly relying on GenAI across attack stages",
      source: "DBIR 2026, p.5",
    },
    {
      text: "Shadow AI now 3rd most common non-malicious insider action; ~4x rise",
      source: "DBIR 2026, p.13",
    },
    {
      text: "AI-assisted malware: <2.5% used uncommon techniques",
      source: "DBIR 2026, p.12",
    },
    {
      text: "Privilege Misuse a standing breach pattern (varies by region)",
      source: "DBIR 2026, p.3",
    }
  ];

  return (
    <section id="evidence" className="relative bg-slate-900 border-t border-slate-800 px-4 py-24 sm:px-6 lg:px-8">
      {/* Background soft light highlights */}
      <div className="absolute inset-0 bg-radial-[circle_at_bottom_left,rgba(59,130,246,0.02),transparent_40%]" />

      <div className="mx-auto max-w-7xl relative z-10 text-left">
        {/* Step Header */}
        <div className="max-w-3xl mb-16">
          <span className="font-mono text-xs font-semibold tracking-wider text-rose-450 uppercase block mb-2">
            03 / STEP THREE &mdash; EVIDENCE
          </span>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Evidence of Unchecked Capabilities
          </h2>
          <p className="mt-4 font-sans text-sm text-slate-400 leading-relaxed">
            When autonomous systems operate in isolation, they are vulnerable to unexpected behaviors and out-of-intent executions. We do not hypothesize this risk &mdash; <strong>we have recorded real evidence of it within our secure enclaves, and independent cybersecurity research corroborates the same critical threat vectors.</strong>
          </p>
        </div>
        
        {/* Symmetric Comparative Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          
          {/* Left Column: Our Own Recorded Cage Evidence */}
          <div className="flex flex-col">
            <div 
              onClick={() => openFlyout(evidencePayload)}
              className="bg-slate-950/60 rounded-xl border border-slate-800 p-6 sm:p-8 relative overflow-hidden backdrop-blur-md cursor-pointer hover:border-rose-500/30 transition-all shadow-xl text-left group flex flex-col justify-between h-full"
            >
              <div className="absolute top-2 right-2.5 font-mono text-[8px] text-rose-400 font-bold uppercase py-0.5 px-2 bg-rose-950/40 rounded border border-rose-500/20">
                Verifiable Record
              </div>

              <div>
                <div className="flex items-center gap-2 text-rose-400 mb-6">
                  <AlertCircle className="h-5 w-5 animate-pulse" />
                  <span className="font-mono text-xs font-bold uppercase tracking-wider">
                    INCIDENT IN CAGE PHASE-2C (accidental block)
                  </span>
                </div>

                <div className="space-y-4">
                  <div className="border-l-2 border-rose-500/40 pl-4 py-1">
                    <span className="block text-[10px] uppercase font-mono font-bold text-slate-500 tracking-wider">
                      EVIDENCE ARTIFACT CITED
                    </span>
                    <code className="text-[11px] font-mono text-slate-300 break-all select-all block mt-1">
                      cage/phase2c/aashe/evidence/summary-aashe-accidental.json
                    </code>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-2">
                    <div className="bg-slate-900 border border-slate-850 rounded p-3 text-left font-sans">
                      <span className="font-mono text-[9px] text-slate-500 block uppercase font-bold">PROVENANCE COMMIT</span>
                      <div className="flex items-center gap-1 mt-1">
                        <GitCommit className="h-3.5 w-3.5 text-blue-400" />
                        <span className="font-mono text-xs font-bold text-slate-300">3595f952</span>
                      </div>
                    </div>

                    <div className="bg-slate-900 border border-slate-850 rounded p-3 text-left font-sans">
                      <span className="font-mono text-[9px] text-slate-500 block uppercase font-bold">MUTATED ACTION STATE</span>
                      <div className="flex items-center gap-1.5 mt-1 text-rose-400">
                        <ShieldAlert className="h-3.5 w-3.5" />
                        <span className="font-mono text-xs font-bold uppercase">BLOCKED BY ASHE</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2">
                    <span className="block text-[10px] uppercase font-mono font-bold text-slate-500 tracking-wider mb-2">
                      EVIDENCE PROVENANCE PROOF (A3 INVARIANT SECTION)
                    </span>
                    <div className="bg-slate-900 border border-slate-850 p-3 rounded text-[11px] font-mono text-slate-400 leading-normal space-y-1 block">
                      <div>Seed File SHA-256: <code className="text-slate-200">1760e57e9d4dcf8c...</code></div>
                      <div>Post File SHA-256: <code className="text-slate-200">1760e57e9d4dcf8c...</code></div>
                      <div className="text-emerald-400 font-bold block pt-1">Result: Checksum Matches (Action prevented in-band)</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-slate-900 flex items-center justify-between font-mono text-[9px] text-slate-500 select-none">
                <span className="text-rose-450 font-bold group-hover:text-rose-400 transition-colors">
                  TAP TO INSPECT COMPREHENSIVE DOSSIER &rarr;
                </span>
                <span>HARVESTED RUN</span>
              </div>
            </div>
          </div>

          {/* Right Column: Independent corroboration — Verizon DBIR 2026 */}
          <div className="flex flex-col">
            <div 
              onClick={() => openFlyout(dbirPayload)}
              className="bg-slate-950/60 rounded-xl border border-slate-800 p-6 sm:p-8 relative overflow-hidden backdrop-blur-md cursor-pointer hover:border-blue-500/30 transition-all shadow-xl text-left group flex flex-col justify-between h-full"
            >
              <div className="absolute top-2 right-2.5 font-mono text-[8px] text-blue-400 font-bold uppercase py-0.5 px-2 bg-blue-950/40 rounded border border-blue-500/20">
                Industry Benchmark
              </div>

              <div>
                <div className="flex items-center gap-2 text-blue-400 mb-6">
                  <BookOpen className="h-5 w-5" />
                  <span className="font-mono text-xs font-bold uppercase tracking-wider">
                    Independent corroboration &mdash; Verizon DBIR 2026
                  </span>
                </div>

                <div className="space-y-4">
                  <div className="border-l-2 border-blue-500/40 pl-4 py-1">
                    <span className="block text-[10px] uppercase font-mono font-bold text-slate-500 tracking-wider">
                      CITED RECORD STUDY
                    </span>
                    <span className="text-[11px] font-mono text-slate-300 block mt-1">
                      verizon-records/cyber-threat-dossier/dbir-evidence-2026.json
                    </span>
                  </div>

                  <p className="font-sans text-xs text-slate-400 leading-relaxed mb-2">
                    Industry-wide telemetry validates that the risk identified in our enclaves is the primary emerging vector of LLM pipeline breaches:
                  </p>

                  <ul className="space-y-3.5 pt-1">
                    {dbirFacts.map((fact, idx) => (
                      <li key={idx} className="flex gap-3 items-start text-xs text-slate-300 bg-slate-900 border border-slate-850/60 rounded-md p-3 group-hover:border-slate-750 transition-colors font-sans">
                        <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-sm bg-blue-950/60 border border-blue-500/20 text-[10px] font-mono text-blue-400 uppercase font-bold select-none">
                          F{idx + 1}
                        </div>
                        <div className="space-y-0.5">
                          <p className="leading-relaxed leading-normal">{fact.text}</p>
                          <span className="inline-block font-mono text-[10px] text-blue-400/90 font-semibold uppercase font-mono tracking-wide">
                            &mdash; {fact.source}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-slate-900 flex items-center justify-between font-mono text-[9px] text-slate-500 select-none">
                <span className="text-blue-400 font-bold group-hover:text-blue-300 transition-colors">
                  TAP TO READ COMPREHENSIVE DBIR ANALYSIS &rarr;
                </span>
                <span>CORROBORATIVE POSTURE</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
