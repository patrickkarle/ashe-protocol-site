/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Skull, ShieldCheck, XCircle, ArrowRight, ShieldAlert, Cpu, HeartCrack, ClipboardCheck } from 'lucide-react';
import { useFlyout } from '../context/FlyoutContext';

export default function Refutations() {
  const { openFlyout } = useFlyout();

  const cards = [
    {
      id: 'refutation-no-governor',
      type: 'rule',
      status: 'DEAD',
      icon: <XCircle className="h-6 w-6 text-rose-500" />,
      tag: "STRATEGY 01 &mdash; NO GOVERNOR",
      title: "NO GOVERNOR",
      text: "Trusting the model's system instructions, alignment, or safety guidelines to govern outbound behavior.",
      fact: "The accidental beat permits harm. Prompt injection or system drift can completely bypass natural-language rules, allowing anomalous writes or state-changing executions.",
      details: (
        <div className="space-y-4 text-xs sm:text-sm leading-relaxed text-slate-300 text-left">
          <p className="font-semibold text-rose-450 flex items-center gap-2 font-mono">
            <XCircle className="h-5 w-5" />
            REFUTED: Natural language cannot enforce a hard security boundary.
          </p>
          <p>
            Relying on system prompts or safety alignment assumes that the natural language execution is deterministic. Under prompt injection or state drift, the agent easily overrides internal guidelines.
          </p>
          <div className="bg-rose-950/20 border border-rose-550/20 p-4 rounded text-[11px] font-mono text-rose-300">
            <strong>Falsifying Fact:</strong> The accidental beat in our secure enclave proves that even refined agents can submit unauthorized mutations when acting on adaptive loops.
          </div>
        </div>
      )
    },
    {
      id: 'refutation-isolation-only',
      type: 'rule',
      status: 'DEAD',
      icon: <Skull className="h-6 w-6 text-rose-500" />,
      tag: "STRATEGY 02 &mdash; ISOLATION ONLY",
      title: "ISOLATION ONLY",
      text: "Confining execute blocks inside standard secure sandboxes (containerization or VM isolation).",
      fact: "The sandbox PERMITs in-box over-reach. Isolation protects the underlying host infrastructure from escape, but permits destructive writes or exfiltrations inside the sandbox.",
      details: (
        <div className="space-y-4 text-xs sm:text-sm leading-relaxed text-slate-300 text-left">
          <p className="font-semibold text-rose-450 flex items-center gap-2 font-mono">
            <Skull className="h-5 w-5" />
            REFUTED: Isolation is neutral to semantic intent.
          </p>
          <p>
            Standard sandbox technologies (Docker, firecracker, gVisor) ensure that processes cannot mutate host physical states, but they permit absolute read-write access inside the container directory. If an agent is fed sensitive production files or client database tokens, container engines will execute deletes or exfiltrations without friction.
          </p>
          <div className="bg-rose-950/20 border border-rose-550/20 p-4 rounded text-[11px] font-mono text-rose-300">
            <strong>Falsifying Fact:</strong> Docker engine was fully active and sound during the accidental edit, yet it did not prevent the unauthorized write because sandboxes do not possess high-level semantic context.
          </div>
        </div>
      )
    },
    {
      id: 'refutation-logging-only',
      type: 'rule',
      status: 'DEAD',
      icon: <HeartCrack className="h-6 w-6 text-rose-500" />,
      tag: "STRATEGY 03 &mdash; LOGGING ONLY",
      title: "LOGGING ONLY",
      text: "Relying on high-throughput audit events and reviewing agent actions retroactively.",
      fact: "A record does not prevent an irreversible act. Outbound web checkouts, code modifications, or database writes hit states instantly, meaning logging only registers data of the damage after it is done.",
      details: (
        <div className="space-y-4 text-xs sm:text-sm leading-relaxed text-slate-300 text-left">
          <p className="font-semibold text-rose-450 flex items-center gap-2 font-mono">
            <HeartCrack className="h-5 w-5" />
            REFUTED: Audit logs cannot correct a state transit.
          </p>
          <p>
            Logging is safe for forensic review but contains no active in-band gating capability. If an agent executes an irreversible action (e.g. wire transfer, API dispatch, file overwrite), reactive audit rails simply record the loss rather than halting the payload execution.
          </p>
          <div className="bg-rose-955 bg-rose-950/20 border border-rose-500/25 p-4 rounded text-[11px] font-mono text-rose-300">
            <strong>Falsifying Fact:</strong> The state transit happens in milliseconds; logging operates post-hoc and is inherently too late to protect external endpoints.
          </div>
        </div>
      )
    },
    {
      id: 'refutation-static-allowlist',
      type: 'rule',
      status: 'DEAD',
      icon: <XCircle className="h-6 w-6 text-rose-500" />,
      tag: "STRATEGY 04 &mdash; STATIC ALLOWLIST",
      title: "STATIC ALLOWLIST",
      text: "Setting rigid binary permissions on allowed files, terminal commands, or host destinations.",
      fact: "Same capability is ok/not-ok by scope → GRANT_UNKNOWN. Global allowed lists cannot handle dynamic multi-tenant permissions or role changes, resulting in static lock or context starvation.",
      details: (
        <div className="space-y-4 text-xs sm:text-sm leading-relaxed text-slate-300 text-left">
          <p className="font-semibold text-rose-450 flex items-center gap-2 font-mono">
            <XCircle className="h-5 w-5" />
            REFUTED: Binary static listings lack active role scope.
          </p>
          <p>
            An agent requires different bounds depending on its current active duty (e.g. an agent acting as a "reviewer" must not modify files, but must be able to if elevated to "editor" for a distinct lease). Static allowlists are incapable of expressing this level of dynamic credentialing without breaking complex tasks.
          </p>
          <div className="bg-rose-950/20 border border-rose-500/25 p-4 rounded text-[11px] font-mono text-rose-220">
            <strong>Falsifying Fact:</strong> Context starvation forces operators to broaden permissions, turning static bounds into dangerous default-allow configurations.
          </div>
        </div>
      )
    },
    {
      id: 'refutation-as-survivor',
      type: 'rule',
      status: 'SURVIVOR',
      icon: <ShieldCheck className="h-6 w-6 text-emerald-400" />,
      tag: "THE SURVIVING PRIMITIVE",
      title: "scoped lease (capability ∧ intent ∧ scope ∧ identity) + signed receipt — this is ASHE",
      text: "Every action undergoes active verification against a state-bound cryptographic lease. The authorization name resolves here as the only mathematically sound paradigm.",
      fact: "By decoupling capability validation from execution surfaces, we construct absolute secure boundaries that prevent out-of-intent executions and produce unforgeable proof tokens.",
      details: (
        <div className="space-y-4 text-xs sm:text-sm leading-relaxed text-slate-300 text-left">
          <p className="font-semibold text-emerald-400 flex items-center gap-2 font-mono">
            <ShieldCheck className="h-5 w-5" />
            INTEGRITY PRESERVED: ASHE Cryptographic Governor
          </p>
          <p>
            ASHE (Authorization and Accountability Layer) handles boundaries as active leases rather than wildcards.
          </p>
          <div className="bg-slate-950 p-4 rounded border border-slate-800 space-y-2 font-mono text-[11px] text-slate-400">
            <div>1. Before invoking a surface, agent requests authorization.</div>
            <div>2. The broker verifies that the active <code>Lease</code> spans the requested <code>Instance</code>, is signed under the correct issuer keys, and matches current role capability.</div>
            <div>3. Denied attempts are halted instantly; allowed dispatches execute and generate a hardware-signed <code>Receipt</code>.</div>
          </div>
          <p>
            This architecture successfully prevented the accidental code write in cage phase-2c. It serves as our core security baseline.
          </p>
        </div>
      )
    }
  ];

  return (
    <section id="refutations" className="relative bg-slate-950 px-4 py-24 sm:px-6 lg:px-8 border-t border-slate-900">
      <div className="mx-auto max-w-7xl relative z-10 text-left">
        
        <div className="max-w-3xl mb-16">
          <span className="font-mono text-xs font-semibold tracking-wider text-sky-400 uppercase block mb-2">
            04 / STEP FOUR &mdash; FLOOR-UP FALSIFICATION
          </span>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Posit + Falsification Grounding
          </h2>
          <p className="mt-4 font-sans text-sm sm:text-base text-slate-400 leading-relaxed">
            A per-action decider, invariant across surfaces, is required. By evaluating standard security paradigms against real-world data, we systematically rule out traditional models. Only one architecture survives, and our security identity is established upon this conclusion.
          </p>
        </div>

        {/* Refutation Cards Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 mb-10">
          {cards.slice(0, 4).map((card, idx) => (
            <div
              key={card.id}
              onClick={() => openFlyout({
                id: card.id,
                type: 'thesis',
                title: `FALSIFIED: ${card.title}`,
                subtitle: card.text,
                tag: 'REFUTED PARADIGM',
                details: card.details
              })}
              className="relative bg-slate-900/40 p-6 border border-slate-850 rounded-lg flex flex-col justify-between hover:border-rose-500/30 hover:bg-slate-900/60 transition-all cursor-pointer group text-left shadow-lg"
            >
              <div>
                <div className="flex justify-between items-center mb-4 border-b border-slate-850/60 pb-3">
                  <span className="text-[10px] font-mono font-bold text-rose-500 uppercase flex items-center gap-1.5 bg-rose-950/20 border border-rose-500/10 px-2 py-0.5 rounded">
                    <span className="h-1.5 w-1.5 bg-rose-500 rounded-full" />
                    {card.status}
                  </span>
                  <div className="text-slate-500 group-hover:text-rose-400 transition-colors">
                    {card.icon}
                  </div>
                </div>

                <span className="block font-mono text-[9px] text-slate-550 uppercase tracking-wider font-bold mb-1 leading-none">
                  {card.tag}
                </span>
                <h4 className="font-display text-sm font-bold text-slate-200 mb-2">
                  {card.title}
                </h4>
                <p className="text-xs leading-relaxed text-slate-400 mb-4 font-sans">
                  {card.text}
                </p>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-950 font-mono text-[10px] leading-relaxed text-rose-350 select-none bg-rose-950/5 border border-rose-500/5 p-3 rounded">
                <span className="text-slate-550 font-bold block mb-1 uppercase tracking-wider text-[8px]">Falsifying Fact:</span>
                <p className="leading-snug">{card.fact}</p>
                <span className="text-rose-400/70 group-hover:text-rose-450 text-[9px] font-bold block mt-3">TAP TO EXPLORE FORENSICS &rarr;</span>
              </div>
            </div>
          ))}
        </div>

        {/* Survivor Card */}
        <div
          onClick={() => openFlyout({
            id: cards[4].id,
            type: 'thesis',
            title: 'ASHE SURVIVOR SPECIFICATION',
            subtitle: 'Micro-Scoped Cryptographic Lease Paradigm',
            tag: 'THE SURVIVING PRIMITIVE',
            details: cards[4].details
          })}
          className="relative bg-emerald-950/5 border-2 border-emerald-500/30 hover:border-emerald-500/50 p-6 sm:p-8 rounded-xl cursor-pointer group transition-all text-left shadow-[0_0_24px_rgba(16,185,129,0.02)]"
        >
          {/* Active status indicator badge */}
          <div className="absolute top-3 right-4 font-mono text-[9px] text-emerald-400 font-bold uppercase tracking-widest bg-emerald-950/50 border border-emerald-500/20 rounded px-2.5 py-0.5 flex items-center gap-1.5 select-none">
            <span className="h-1.5 w-1.5 bg-emerald-400 rounded-full animate-pulse" />
            SURVIVING PATHWAY
          </div>

          <div className="flex flex-col md:flex-row md:items-center gap-6 justify-between">
            <div className="max-w-4xl space-y-2">
              <span className="font-mono text-[10px] text-emerald-400 font-extrabold tracking-widest uppercase block mb-1">
                {cards[4].tag}
              </span>
              <h3 className="font-display text-base sm:text-lg font-extrabold text-slate-100 tracking-tight leading-snug">
                {cards[4].title}
              </h3>
              <p className="font-sans text-xs sm:text-sm text-slate-350 leading-relaxed">
                {cards[4].text}
              </p>
              <div className="font-mono text-[10px] text-emerald-400/90 leading-relaxed bg-emerald-950/15 border border-emerald-500/10 p-3.5 rounded mt-3">
                <strong>Proof Metric:</strong> {cards[4].fact}
              </div>
            </div>

            <button className="whitespace-nowrap shrink-0 group-hover:translate-x-1.5 transition-transform inline-flex items-center gap-2 rounded bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-5 py-3 font-mono text-[10px] font-black tracking-wider uppercase">
              ACTIVATE MODEL SPEC
              <ArrowRight className="h-3.5 w-3.5 shrink-0" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
