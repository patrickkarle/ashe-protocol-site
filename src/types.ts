/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ADR {
  id: string; // ADR-001
  title: string;
  category: 'Security' | 'Protocol' | 'Cryptographic' | 'Networking' | 'System' | 'Storage' | 'Attestation';
  status: 'Accepted' | 'Implemented' | 'Active';
  summary: string;
}

export interface BrokerEvent {
  id: string;
  timestamp: string;
  arm: string;
  capability: string;
  action: 'ALLOW' | 'BLOCK';
  details?: string;
  target?: string;
  payloadSize?: string;
  conformanceId?: string;
  attackId?: string;
  source?: string;
}

export interface CapabilityMapping {
  capability: string;
  technique: string;
  techniqueName: string;
  adversaryTactic: string;
  relevance: string;
}

export interface ArmInfo {
  id: string;
  name: string;
  title: string;
  description: string;
  oracleValue: string;
  colorClass: string;
  caps: string[];
}
