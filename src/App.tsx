/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { FlyoutProvider } from './context/FlyoutContext';
import GlobalFlyoutOverlay from './components/GlobalFlyoutOverlay';
import TopNav from './components/TopNav';
import Hero from './components/Hero';
import Characterize from './components/Characterize';
import Evidence from './components/Evidence';
import Refutations from './components/Refutations';
import BrokerSimulation from './components/BrokerSimulation';
import FourArms from './components/FourArms';
import EventConsole from './components/EventConsole';
import LiveProof from './components/LiveProof';
import AttackMapping from './components/AttackMapping';
import DecisionTrail from './components/DecisionTrail';
import ClosingVision from './components/ClosingVision';

export default function App() {
  const [mousePos, setMousePos] = useState<{ x: number; y: number } | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      setIsHovered(true);
    };

    const handlePointerLeave = () => {
      setIsHovered(false);
    };

    window.addEventListener('pointermove', handlePointerMove);
    document.addEventListener('pointerleave', handlePointerLeave);
    
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return (
    <FlyoutProvider>
      <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased overflow-x-hidden selection:bg-sky-500/30 selection:text-white relative">
        {/* Dynamic pointer-glow tracking of screen coordinates */}
        {isHovered && mousePos && (
          <div
            className="pointer-events-none fixed z-[9999] h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/8 blur-2xl transition-all duration-75 ease-out select-none"
            style={{
              left: mousePos.x,
              top: mousePos.y,
            }}
          />
        )}

        {/* Sticky Navigation Header */}
        <TopNav />

        {/* Step 1: GOAL + ground state (hero) */}
        <Hero />

        {/* Step 2: CHARACTERIZE: an action = a capability against a surface; some irreversible. */}
        <Characterize />

        {/* Step 3: EVIDENCE: agents emit out-of-intent capabilities (real: the accidental BLOCK). */}
        <Evidence />

        {/* Step 4: THE REFUTATIONS: no governor, isolation only, logging only, static allowlist. Survivor: ASHE */}
        <Refutations />

        {/* Step 5: THE BROKER, SIMULATED: play/step/pause state-machine panel */}
        <BrokerSimulation />

        {/* Step 6: THE FOUR ARMS (arm-summary.json) */}
        <FourArms />

        {/* Step 7: Event Console (events.json) */}
        <EventConsole />

        {/* Step 8: Receipts (receipt-sample.json) */}
        <LiveProof />

        {/* Step 9: ATT&CK */}
        <AttackMapping />

        {/* Step 10: Decisions */}
        <DecisionTrail />

        {/* Settle & close, clean footer */}
        <ClosingVision />

        {/* Floating overlays for interactive shared morph-element cards */}
        <GlobalFlyoutOverlay />
      </div>
    </FlyoutProvider>
  );
}
