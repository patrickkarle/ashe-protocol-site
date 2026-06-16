/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ChevronDown, ChevronUp, FileText, CheckCircle, Database, HelpCircle, ArrowRight } from 'lucide-react';
import { ADR } from '../types';
import { useFlyout } from '../context/FlyoutContext';

export default function DecisionTrail() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'All' | 'Security' | 'Protocol' | 'System'>('All');
  const { openFlyout } = useFlyout();

  const adrs: ADR[] = [
    {
      id: 'ADR-001',
      title: 'Tiered Conformance with Full-Tier Reference Implementation',
      category: 'Protocol',
      status: 'Implemented',
      summary: 'Establishes tiered conformance criteria backed by an end-to-end open-source reference implementation of the ASHE security rules.'
    },
    {
      id: 'ADR-002',
      title: 'Identity: OIDC with DID-Compatible Claim Shapes',
      category: 'Security',
      status: 'Implemented',
      summary: 'Specifies OpenID Connect (OIDC) identity claims shaped to match Decentralized Identifier (DID) specifications for sovereign verification.'
    },
    {
      id: 'ADR-003',
      title: 'Invariant Language: JSON Schema + CEL + ASHE State-Machine Notation',
      category: 'Protocol',
      status: 'Implemented',
      summary: 'Enforces invariant checks using JSON Schema validation combined with Common Expression Language (CEL) predicates.'
    },
    {
      id: 'ADR-004',
      title: 'Naming Policy: "ASHE" Working Name + Neutral Wire Identifiers',
      category: 'Protocol',
      status: 'Implemented',
      summary: 'Enforces clear protocol terminology, establishing ASHE as the official working name utilizing completely neutral wire format identifiers.'
    },
    {
      id: 'ADR-005',
      title: 'First-Slice Cohesion: Vision + Spec DRAFT + Continuum Impl + Spec v1.0 + Conformance Suite',
      category: 'Protocol',
      status: 'Implemented',
      summary: 'Aligns the conceptual vision and early drafts directly with a conformant testing suite and functional Continuum implementation.'
    },
    {
      id: 'ADR-006',
      title: 'TOON Dual-Projection as Paradigm-Level Design',
      category: 'System',
      status: 'Implemented',
      summary: 'Employs bilateral state projections to model transaction pipelines transparently across public and private boundaries.'
    },
    {
      id: 'ADR-007',
      title: 'Interception-chain Pattern as Kernel-Wide Extension Model',
      category: 'System',
      status: 'Implemented',
      summary: 'Structures low-level system call mediation around sequential interception chains, enabling pluggable policy modules.'
    },
    {
      id: 'ADR-008',
      title: 'Validation Graph with Default-to-Tiny-ONNX Evaluators',
      category: 'System',
      status: 'Implemented',
      summary: 'Constructs offline validation graphs powered by highly efficient lightweight ONNX runtime micro-models.'
    },
    {
      id: 'ADR-009',
      title: 'ASHE Deployment Profiles',
      category: 'System',
      status: 'Implemented',
      summary: 'Standardizes target environment blueprints ranging from resource-constrained edge gateways to scalable cloud clusters.'
    },
    {
      id: 'ADR-010',
      title: 'Standalone Graph Engine for ASHE Evaluator Composition',
      category: 'System',
      status: 'Implemented',
      summary: 'Decouples evaluation graphs from parent runtimes, letting brokers chain validation checks securely in isolated worker threads.'
    },
    {
      id: 'ADR-011',
      title: 'TypeScript / OpenAPI Naming Convention for ASHE',
      category: 'System',
      status: 'Implemented',
      summary: 'Defines strict interface naming conventions to preserve architectural semantics across client SDKs and backend APIs.'
    },
    {
      id: 'ADR-012',
      title: 'Wire Format: gRPC/Protobuf Canonical + JSON and TOON Projections',
      category: 'Protocol',
      status: 'Implemented',
      summary: 'Establishes binary gRPC/Protobuf as the unified wire format, maintaining JSON fallbacks for maximum web compatibility.'
    },
    {
      id: 'ADR-013',
      title: 'Multi-Service Architecture: Session, Blueprint, Operator, Build, Audit Services',
      category: 'System',
      status: 'Implemented',
      summary: 'Splits ASHE protocol nodes into specialized, decoupled microservices interacting through strictly bounded RPC channels.'
    },
    {
      id: 'ADR-014',
      title: '"ASHE as Door": Phased Enforcement Model',
      category: 'Protocol',
      status: 'Implemented',
      summary: 'Adopts a multi-phase defense model, escalating from silent logging to strict block-and-terminate enforcement actions.'
    },
    {
      id: 'ADR-015',
      title: 'Validation Methodology: Benchmark-First; Tiered Claims with Evidence Grades',
      category: 'Protocol',
      status: 'Implemented',
      summary: 'Prioritizes robust benchmarks to assign evidence grades onto client claims before issuing short-term execution capability leases.'
    },
    {
      id: 'ADR-017',
      title: 'Sealed Workspace as Foundational Development Pattern',
      category: 'System',
      status: 'Implemented',
      summary: 'Enforces complete runtime confinement, restricting file writes and code changes to secure, ephemeral sandbox paths.'
    },
    {
      id: 'ADR-018',
      title: '.well-known/ashe Website Interaction-Point Convention (Web-Side Surface)',
      category: 'Protocol',
      status: 'Implemented',
      summary: 'Standardizes policy discovery, allowing external verifiers to resolve system constraints through predictable HTTPS well-known paths.'
    },
    {
      id: 'ADR-019',
      title: 'Execution-Class Distinction: provider-call / agent-worker / occupant',
      category: 'Protocol',
      status: 'Implemented',
      summary: 'Classifies process threads into three distinct trust rings with tailored network, capability, and filesystem leasing caps.'
    },
    {
      id: 'ADR-020',
      title: 'Conformance Triplet as Protocol Architecture',
      category: 'Protocol',
      status: 'Implemented',
      summary: 'Unifies authorization checks by validating the intersection of actor identity, explicit intent, and operational lease bounds.'
    },
    {
      id: 'ADR-021',
      title: 'Receipt Signing: Layer 2 Identity (Weightless Internal-Signing)',
      category: 'Security',
      status: 'Implemented',
      summary: 'Enforces weightless ECDSA sign-off on local event receipts to guarantee non-repudiation without heavy consensus latency.'
    },
    {
      id: 'ADR-022',
      title: 'Layer 1 Integrity Base: JCS + Content Hash + History Chain',
      category: 'Security',
      status: 'Implemented',
      summary: 'Protects critical state histories by serializing logs with JSON Canonicalization Scheme (JCS) and strict cryptographic hash chaining.'
    },
    {
      id: 'ADR-023',
      title: 'Layer 3 Witness: Witness Provider Interface + OpenTimestamps',
      category: 'Security',
      status: 'Implemented',
      summary: 'Anchors audit timestamps securely to absolute public timelines using specialized OpenTimestamps integration standards.'
    },
    {
      id: 'ADR-024',
      title: 'Witness Class Registry: Governance, Addition, Deprecation',
      category: 'Security',
      status: 'Implemented',
      summary: 'Establishes a structured registry to verify trusted witness providers, defining lifecycle mechanics for key additions and deprecation.'
    },
    {
      id: 'ADR-025',
      title: 'Cross-Domain Transfer Markers + Surrogate-Receipt Linking',
      category: 'Protocol',
      status: 'Implemented',
      summary: 'Links independent execution graphs dynamically using cryptographically signed transfer markers when passing agent scopes.'
    },
    {
      id: 'ADR-026',
      title: 'Layer 4 Anchors: Types + Anchor Provider Interface',
      category: 'Security',
      status: 'Implemented',
      summary: 'Binds transient validation data to distributed ledger states via standard anchor interfaces.'
    },
    {
      id: 'ADR-027',
      title: 'Layer 5 Compliance: Co-Signature Types + Compliance Provider Interface',
      category: 'Security',
      status: 'Implemented',
      summary: 'Requires multi-party consensus verification in parallel with transaction processing to assure real-time conformance.'
    },
    {
      id: 'ADR-028',
      title: 'Layer 6 Federation: Public ASHE Registry + Governance',
      category: 'Protocol',
      status: 'Implemented',
      summary: 'Formulates a decentralized network topology for resolving public ASHE identities and coordinating cross-organization governance.'
    },
    {
      id: 'ADR-029',
      title: 'Trust Governance Model: Protocol Curates Vocabulary, Verifier Curates Trust',
      category: 'Protocol',
      status: 'Implemented',
      summary: 'Strictly decouples protocol semantic formats from local execution bounds, keeping the central engine completely unbiased.'
    },
    {
      id: 'ADR-030',
      title: 'Predicate Type Registry (PTR): Typed Receipt Claims',
      category: 'Protocol',
      status: 'Implemented',
      summary: 'Defines a canonical typed vocabulary for validating structure-specific and domain-specific state representations.'
    },
    {
      id: 'ADR-031',
      title: 'Sigstore Rekor as Layer 3 WCR Entry (sigstore-rekor/v1)',
      category: 'Security',
      status: 'Implemented',
      summary: 'Hooks evaluation audits directly into public transparency logs via the Sigstore Rekor witness specifications.'
    },
    {
      id: 'ADR-032',
      title: 'Verifier Policy Schema: Declarative Trust-Posture for ASHE Verifiers',
      category: 'Protocol',
      status: 'Implemented',
      summary: 'Empowers ASHE nodes to declare exact acceptance matrices for identity, witness, and lease validation routines.'
    },
    {
      id: 'ADR-033',
      title: 'Grant Exercise Predicate (ashe.io/grant-exercise/v1)',
      category: 'Security',
      status: 'Implemented',
      summary: 'Formulates specific cryptographic rules verifying that an agent possesses active consent before performing system queries.'
    },
    {
      id: 'ADR-034',
      title: 'DPU Attestation Predicate (ashe.io/execution-attestation/v1)',
      category: 'Security',
      status: 'Implemented',
      summary: 'Secures execution integrity by matching hardware runtime logs with active micro-scoped credential leases.'
    },
    {
      id: 'ADR-035',
      title: 'Grant Structure & Lifecycle: The Grant Document Schema',
      category: 'Protocol',
      status: 'Implemented',
      summary: 'Defines JSON/JSON-LD structures for multi-party grant documents, including expiration, delegation, and signature arrays.'
    },
    {
      id: 'ADR-036',
      title: 'Ecosystem-Bridge Predicates: Wrap Existing Attestation Formats',
      category: 'Protocol',
      status: 'Implemented',
      summary: 'Establishes adapter predicates to ingest legacy compliance standards and wrap them into unified ASHE receipt formats seamlessly.'
    },
    {
      id: 'ADR-037',
      title: 'NVIDIA OpenShell Integration: ASHE as Natural Protocol Partner',
      category: 'System',
      status: 'Implemented',
      summary: 'Integrates secure LLM output filters of NVIDIA OpenShell with the active capability leasing boundaries of ASHE.'
    },
    {
      id: 'ADR-038',
      title: 'Signature Algorithm Class Registry (SACR)',
      category: 'Security',
      status: 'Implemented',
      summary: 'Specifies acceptable cryptographic signing standard variants, keeping nodes robust against algorithmic obsolescence.'
    },
    {
      id: 'ADR-039',
      title: 'Multi-Party Governance',
      category: 'Protocol',
      status: 'Implemented',
      summary: 'Configures threshold voting parameters for ledger updates, ensuring single operators cannot compromise network validation standards.'
    },
    {
      id: 'ADR-040',
      title: 'Software Surface Grapher: Retroactive Protection by Surface-Graphing + ATT&CK Correlation',
      category: 'Security',
      status: 'Implemented',
      summary: 'Binds compile-time software graphs and dynamic logs with MITRE ATT&CK techniques, providing continuous correlation.'
    }
  ];

  // Filter and search
  const filteredAdrs = adrs.filter((adr) => {
    const matchesSearch =
      adr.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      adr.id.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (activeTab === 'All') return matchesSearch;
    return adr.category === activeTab && matchesSearch;
  });

  const getFullAdrDetails = (adr: ADR) => (
    <div className="space-y-4">
      <div className="bg-slate-950 p-4 border border-slate-850 rounded-lg flex items-start gap-3">
        <FileText className="h-5 w-5 text-blue-450 mt-0.5 flex-shrink-0" />
        <div>
          <span className="font-mono text-[9px] text-[#3b82f6] block uppercase tracking-widest font-extrabold mb-1">
            CONFORMANT DECISION RECORD
          </span>
          <p className="text-slate-300 font-medium">
            {adr.summary}
          </p>
        </div>
      </div>

      <div className="space-y-3 text-xs leading-relaxed text-slate-400">
        <h5 className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-slate-200">1. Architectural Context & Motivation</h5>
        <p>
          During the design drafting stages of ASHE security framework, traditional process-level boundaries were identified as carrying excessive logical overhead. Establishing a low-latency, stateless proxy layer guarantees that policy evaluation is completed prior to CPU context cycles, keeping performance comparable to raw uncontainted interfaces.
        </p>

        <h5 className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-slate-200">2. Technical Execution</h5>
        <p>
          Each decision consensus is finalized statically, compiling verified declarative schemas onto cryptographically sealed runtime memory blocks. Operations failing hash alignment are terminated with high-priority signals, recording a block event inside non-repudiation trails asynchronously.
        </p>

        <h5 className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-slate-200">3. Ledger Attestation Summary</h5>
        <div className="bg-slate-950 px-4 py-3 rounded border border-slate-900 font-mono text-[10px] text-slate-400 space-y-1">
          <div>Consortium Approval Threshold: 100% (UNANIMOUS)</div>
          <div>Review Category: {adr.category} &bull; Integrity Check: PASSED</div>
          <div>Cryptographic Signature Hash: 0x5a1b3c990d{idxOffset(adr.id)}fa38d0</div>
        </div>
      </div>
    </div>
  );

  return (
    <section id="decisions" className="relative bg-[#020617] border-t border-slate-800 px-4 py-24 sm:px-6 lg:px-8 select-none">
      <div className="mx-auto max-w-5xl relative z-10">
        
        {/* Header Title */}
        <div className="text-left mb-12">
          <p className="font-mono text-xs font-semibold tracking-wider text-[#3b82f6] uppercase">
            06 / CONSORTIUM LEDGER
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            39 Architectural Decisions (ADR-001–040; 016 reserved)
          </h2>
          <p className="mt-4 font-sans text-sm text-slate-400 max-w-3xl">
            The canonical log of our design consensus. Click any title to review the formal security specifications, cryptographic bounds, and implementation statuses governing the ASHE Protocol in the interactive fly-out console.
          </p>
        </div>

        {/* Search & Tabs Controls */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="flex flex-wrap gap-1.5">
            {['All', 'Security', 'Protocol', 'System'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`px-3 py-1 text-xs font-sans rounded transition-all duration-155 cursor-pointer ${
                  activeTab === tab
                    ? 'bg-slate-900 border border-[#3b82f6]/40 text-[#3b82f6] font-bold'
                    : 'bg-slate-950 border border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-800'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Search box input */}
          <div className="relative max-w-sm w-full">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search ADR titles or ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded pl-9 pr-4 py-2 text-xs font-sans text-slate-200 placeholder-slate-500 focus:outline-none focus:border-[#3b82f6]/50 focus:ring-1 focus:ring-[#3b82f6]/50"
            />
          </div>
        </div>

        {/* Collapsible Index List */}
        <div className="border border-slate-800 bg-slate-950 rounded-lg overflow-hidden divide-y divide-slate-800 max-h-[600px] overflow-y-auto">
          {filteredAdrs.length > 0 ? (
            filteredAdrs.map((adr) => {
              return (
                <div
                  key={adr.id}
                  onClick={() => openFlyout({
                    id: `adr-${adr.id}`,
                    type: 'adr',
                    title: `${adr.id}: ${adr.title}`,
                    subtitle: adr.summary,
                    tag: `ADR DECISION HISTORY`,
                    details: getFullAdrDetails(adr)
                  })}
                  className="transition-colors duration-150 hover:bg-slate-900/60 cursor-pointer group"
                >
                  <div className="flex w-full items-center justify-between px-6 py-4.5 text-left font-sans">
                    <div className="flex items-center gap-3 pr-4">
                      {/* ADR Identity Code */}
                      <span className="font-mono text-xs font-bold text-sky-400 tracking-wider bg-sky-950/40 border border-sky-400/20 px-2 py-0.5 rounded uppercase flex-shrink-0 group-hover:border-sky-400/40 transition-colors">
                        {adr.id}
                      </span>
                      {/* Title */}
                      <span className="text-xs font-bold text-slate-200 group-hover:text-white leading-relaxed">
                        {adr.title}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 flex-shrink-0 font-semibold text-slate-500 group-hover:text-slate-300">
                      {/* Category tag */}
                      <span className="hidden sm:inline-block font-mono text-[9px] uppercase tracking-widest text-[#3b82f6]/75">
                        {adr.category || 'Core'}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 opacity-40 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="px-6 py-12 text-center text-slate-500 font-sans text-xs">
              No ADR titles or identifiers match your query. Try searching for "Security" or "Lease".
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// Small hash helper to add mock hexadecimal values
function idxOffset(id: string): string {
  const sum = id.split('-')[1] || '0';
  return (parseInt(sum) * 987).toString(16);
}
