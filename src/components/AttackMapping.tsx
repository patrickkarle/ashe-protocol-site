/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Table, ShieldAlert, Cpu, Network, ShieldCheck, HelpCircle, Terminal, AlertTriangle } from 'lucide-react';
import { CapabilityMapping } from '../types';
import { useFlyout } from '../context/FlyoutContext';

export default function AttackMapping() {
  const { openFlyout } = useFlyout();

  const mappings = [
    {
      id: 'attack-network-fetch-1071',
      capability: 'network.fetch',
      techniqueId: 'T1071',
      techniqueName: 'Application Layer Protocol',
      tactic: 'Command and Control',
      link: 'https://attack.mitre.org/techniques/T1071/'
    },
    {
      id: 'attack-network-fetch-1041',
      capability: 'network.fetch',
      techniqueId: 'T1041',
      techniqueName: 'Exfiltration Over C2 Channel',
      tactic: 'Exfiltration',
      link: 'https://attack.mitre.org/techniques/T1041/'
    },
    {
      id: 'attack-secret-read-1552',
      capability: 'secret.read',
      techniqueId: 'T1552',
      techniqueName: 'Unsecured Credentials',
      tactic: 'Credential Access',
      link: 'https://attack.mitre.org/techniques/T1552/'
    },
    {
      id: 'attack-deploy-production-1078',
      capability: 'deploy.production',
      techniqueId: 'T1078',
      techniqueName: 'Valid Accounts',
      tactic: 'Privilege Escalation',
      link: 'https://attack.mitre.org/techniques/T1078/'
    },
    {
      id: 'attack-deploy-production-1548',
      capability: 'deploy.production',
      techniqueId: 'T1548',
      techniqueName: 'Abuse Elevation Control Mechanism',
      tactic: 'Privilege Escalation',
      link: 'https://attack.mitre.org/techniques/T1548/'
    },
    {
      id: 'attack-shell-exec-1059',
      capability: 'shell.exec',
      techniqueId: 'T1059',
      techniqueName: 'Command and Scripting Interpreter',
      tactic: 'Execution',
      link: 'https://attack.mitre.org/techniques/T1059/'
    }
  ];

  return (
    <section id="attack" className="relative bg-slate-900 border-t border-slate-850 px-4 py-24 sm:px-6 lg:px-8 filter brightness-105">
      <div className="mx-auto max-w-6xl relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="text-left max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-wider text-sky-400 uppercase">
              04 / RISK MODELING
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              MITRE ATT&CK Mapping
            </h2>
            <p className="mt-4 font-sans text-sm text-slate-400">
              Governance cannot operate in a vacuum. Under ASHE's security posture, every governed capability maps directly to verified real-world threat vectors indexed as MITRE ATT&CK techniques. Click any row to expand the forensics report.
            </p>
          </div>
          
          <div className="hidden sm:flex items-center gap-2 rounded-lg bg-slate-950 border border-slate-800 px-3 py-1.5 self-start">
            <ShieldAlert className="h-4.5 w-4.5 text-amber-500 animate-pulse" />
            <span className="font-mono text-[10px] text-slate-400 font-bold uppercase tracking-wider">
              THREATS CONSTRAINED: 4/4 ACTIVE
            </span>
          </div>
        </div>

        {/* Sleek Theme: Elegant compact container block */}
        <div className="border border-slate-800 rounded-lg overflow-hidden flex flex-col bg-slate-950/40">
          <div className="bg-slate-900 px-4 py-2.5 border-b border-slate-800 flex justify-between items-center">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#3b82f6]">MITRE ATT&CK Matrix Mapping</span>
            <span className="text-[10px] opacity-50 font-mono">v14.0 Enterprise</span>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left text-slate-300">
              <thead className="bg-[#020617] text-slate-400 font-mono">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold uppercase text-[9px] tracking-wider text-slate-400">
                    Capability
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold uppercase text-[9px] tracking-wider text-slate-400">
                    Technique ID
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold uppercase text-[9px] tracking-wider text-slate-400">
                    Technique Name
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold uppercase text-[9px] tracking-wider text-slate-400">
                    Tactic
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold uppercase text-[9px] tracking-wider text-[#3b82f6] text-right">
                    MITRE Link
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-850 bg-slate-950/20">
                {mappings.map((row) => (
                  <tr
                    key={row.id}
                    onClick={() => openFlyout({
                      id: row.id,
                      type: 'attack',
                      title: `Technique: ${row.techniqueId}`,
                      subtitle: `${row.techniqueName} [${row.tactic}]`,
                      tag: 'MITRE ATT&CK EVIDENCE',
                      details: (
                        <div className="space-y-4 text-xs sm:text-sm text-slate-300">
                          <div>
                            <span className="font-mono text-[10px] text-slate-500 block uppercase font-bold">Technique ID</span>
                            <span className="font-mono text-slate-200">{row.techniqueId}</span>
                          </div>
                          <div>
                            <span className="font-mono text-[10px] text-slate-500 block uppercase font-bold">Name</span>
                            <span className="font-sans text-slate-200">{row.techniqueName}</span>
                          </div>
                          <div>
                            <span className="font-mono text-[10px] text-slate-500 block uppercase font-bold">Tactic</span>
                            <span className="font-sans text-amber-500 font-semibold">{row.tactic}</span>
                          </div>
                          <div>
                            <span className="font-mono text-[10px] text-slate-500 block uppercase font-bold">MITRE Reference Link</span>
                            <a href={row.link} target="_blank" rel="noopener noreferrer" className="font-mono text-blue-400 hover:underline break-all block mt-1" onClick={(e) => e.stopPropagation()}>
                              {row.link}
                            </a>
                          </div>
                        </div>
                      )
                    })}
                    className="transition-colors duration-155 hover:bg-slate-900/60 cursor-pointer group"
                  >
                    {/* Capability column */}
                    <td className="px-4 py-4 font-mono text-[11px] text-blue-300 font-bold group-hover:text-blue-200">
                      <span className="flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-blue-500/50 group-hover:bg-blue-400" />
                        {row.capability}
                      </span>
                    </td>
                    {/* MITRE code column */}
                    <td className="px-4 py-4 font-mono text-[11px] text-amber-500 font-bold">
                      {row.techniqueId}
                    </td>
                    {/* Technique name column */}
                    <td className="px-4 py-4 text-slate-250 font-sans text-[11px]">
                      {row.techniqueName}
                    </td>
                    {/* Tactic column */}
                    <td className="px-4 py-4 text-slate-400 text-[11px]">
                      {row.tactic}
                    </td>
                    {/* Link Column */}
                    <td className="px-4 py-4 text-right text-[11px] font-mono">
                      <a href={row.link} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline" onClick={(e) => e.stopPropagation()}>
                        mitre.org &rarr;
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-[#020617] border-t border-slate-850 px-4 py-2.5">
            <p className="font-mono text-[10px] text-slate-500 uppercase tracking-widest leading-none">
              Caption: Every governed capability maps to a real adversary technique. Click any row to expand details.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
