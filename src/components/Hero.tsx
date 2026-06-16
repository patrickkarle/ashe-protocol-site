/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Sparkles, CheckCircle2, XCircle } from 'lucide-react';

const VERDICT_SEQUENCE = [
  'ALLOW', 'BLOCK', 'ALLOW', 'BLOCK', 'BLOCK', 'BLOCK', 'ALLOW', 'ALLOW', 'BLOCK', 'ALLOW'
];

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeVerdictIndex, setActiveVerdictIndex] = useState(0);

  // Auto-advance verdict sequence for pulsing
  useEffect(() => {
    const verdictInterval = setInterval(() => {
      setActiveVerdictIndex((prev) => (prev + 1) % VERDICT_SEQUENCE.length);
    }, 2800);
    return () => clearInterval(verdictInterval);
  }, []);

  // Canvas-based dynamic background showing agent mesh derived from events data
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    // Seeded data points for the nodes representing events.json's sequential layout
    interface Node {
      x: number;
      y: number;
      vx: number;
      vy: number;
      label: string;
      role: string;
      isPulseNode: boolean;
      pulseColor: 'green' | 'red' | null;
      basePulse: number;
    }

    const labels = [
      { label: 'network.fetch', role: 'WASHE' },
      { label: 'secret.read', role: 'CASHE' },
      { label: 'deploy.production', role: 'AASHE' },
      { label: 'process.fork', role: 'CASHE' },
      { label: 'network.fetch', role: 'WASHE' },
      { label: 'shell.exec', role: 'AASHE' },
      { label: 'receipt.sign', role: 'PROOF' },
      { label: 'resource.read', role: 'WASHE' },
      { label: 'secret.read', role: 'CASHE' },
      { label: 'ledger.write', role: 'AASHE' }
    ];

    const nodes: Node[] = [];
    const numNodes = 14;

    for (let i = 0; i < numNodes; i++) {
      const isPulse = i < labels.length;
      const data = isPulse ? labels[i] : { label: 'isolation.cage', role: 'CONTAINER' };
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        label: data.label,
        role: data.role,
        isPulseNode: isPulse,
        pulseColor: isPulse ? (VERDICT_SEQUENCE[i] === 'ALLOW' ? 'green' : 'red') : null,
        basePulse: Math.random() * Math.PI * 2
      });
    }

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      // Draw background network lines
      ctx.strokeStyle = 'rgba(30, 41, 59, 0.4)';
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 260) {
            const alpha = (1 - dist / 260) * 0.25;
            ctx.strokeStyle = `rgba(51, 65, 85, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw nodes and pulses
      nodes.forEach((node, idx) => {
        // Move nodes slightly inside boundaries
        node.x += node.vx;
        node.y += node.vy;

        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;

        const isCurrentActivePulse = node.isPulseNode && idx === activeVerdictIndex;
        const pulseRatio = (Math.sin(time * 0.003 + node.basePulse) + 1) / 2;

        if (node.isPulseNode) {
          const isAllow = VERDICT_SEQUENCE[idx] === 'ALLOW';
          const colorHex = isAllow ? '34, 197, 94' : '239, 68, 68'; // green vs red
          
          if (isCurrentActivePulse) {
            // Draw a big active broadcast pulse
            ctx.fillStyle = `rgba(${colorHex}, 0.05)`;
            ctx.beginPath();
            ctx.arc(node.x, node.y, 40 + Math.sin(time * 0.01) * 15, 0, Math.PI * 2);
            ctx.fill();

            ctx.strokeStyle = `rgba(${colorHex}, 0.5)`;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.arc(node.x, node.y, 15 + Math.sin(time * 0.01) * 10, 0, Math.PI * 2);
            ctx.stroke();
          }

          // Core dot
          ctx.fillStyle = isCurrentActivePulse 
            ? `rgba(${colorHex}, 0.95)` 
            : `rgba(${colorHex}, ${0.15 + pulseRatio * 0.15})`;
          ctx.beginPath();
          ctx.arc(node.x, node.y, isCurrentActivePulse ? 6 : 4, 0, Math.PI * 2);
          ctx.fill();

          // Border rings
          ctx.strokeStyle = isCurrentActivePulse
            ? `rgba(${colorHex}, 0.8)`
            : `rgba(${colorHex}, 0.2)`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(node.x, node.y, isCurrentActivePulse ? 10 : 8, 0, Math.PI * 2);
          ctx.stroke();

          // Labels for agent mesh
          if (width > 640) {
            ctx.fillStyle = isCurrentActivePulse ? 'rgba(241, 245, 249, 0.95)' : 'rgba(148, 163, 184, 0.4)';
            ctx.font = 'bold 9px monospace';
            ctx.fillText(node.label, node.x + 12, node.y + -2);

            ctx.fillStyle = isCurrentActivePulse ? (isAllow ? 'rgba(74, 222, 128, 0.9)' : 'rgba(248, 113, 113, 0.9)') : 'rgba(100, 116, 139, 0.3)';
            ctx.font = '8px monospace';
            ctx.fillText(`${node.role}:${VERDICT_SEQUENCE[idx]}`, node.x + 12, node.y + 8);
          }
        } else {
          // Regular silent cage node
          ctx.fillStyle = `rgba(100, 116, 139, ${0.1 + pulseRatio * 0.15})`;
          ctx.beginPath();
          ctx.arc(node.x, node.y, 3, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      animationId = requestAnimationFrame(draw);
    };

    animationId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, [activeVerdictIndex]);

  const smoothScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const currentVerdict = VERDICT_SEQUENCE[activeVerdictIndex];

  return (
    <div
      id="hero"
      ref={containerRef}
      className="relative flex min-h-[95vh] items-center justify-center overflow-hidden bg-slate-950 pt-20"
    >
      {/* Background canvas rendering authentic verdict pulses */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        <canvas ref={canvasRef} className="h-full w-full opacity-60" />

        {/* Ambient Dark radial mask to keep readability supreme */}
        <div className="absolute inset-0 bg-radial-[circle_at_center,transparent_30%,#020617_95%] mix-blend-multiply" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#020617] to-transparent" />
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#020617]/80 to-transparent" />
      </div>

      {/* Main Content Layout Container */}
      <div className="relative z-20 mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8 filter brightness-105">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center"
        >
          {/* Active seed ticker */}
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-slate-800 bg-slate-900/60 backdrop-blur px-3.5 py-1.5 font-mono text-xs">
            <span className="relative flex h-2 w-2">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                currentVerdict === 'ALLOW' ? 'bg-emerald-400' : 'bg-rose-400'
              }`}></span>
              <span className={`relative inline-flex rounded-full h-2 w-2 ${
                currentVerdict === 'ALLOW' ? 'bg-emerald-500' : 'bg-rose-500'
              }`}></span>
            </span>
            <span className="text-slate-400">
              MAPPED SEQUENTIAL SEED: <strong className={currentVerdict === 'ALLOW' ? 'text-emerald-400' : 'text-rose-400'}>{currentVerdict}</strong>
            </span>
          </div>

          {/* Core Headline */}
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight max-w-4xl mb-6 text-balance text-center leading-tight">
            ASHE &mdash; the{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-400 to-indigo-400">
              authorization-and-accountability
            </span>{' '}
            layer beneath the agent economy.
          </h1>

          {/* Subheading */}
          <p className="mt-4 max-w-3xl font-sans text-sm sm:text-base leading-relaxed text-slate-350 mb-10 text-balance text-center">
            An agent emits actions into the world. What must govern them so capability is preserved and irreversible harm prevented &mdash; and why is that governor forced, not chosen?
          </p>

          {/* Action Triggers */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => smoothScrollTo('characterize')}
              className="px-6 py-3 bg-white text-slate-950 font-bold text-xs rounded hover:bg-slate-100 transition-colors uppercase tracking-wider cursor-pointer"
            >
              Follow the proof
            </button>
            <button
              onClick={() => smoothScrollTo('four-arms')}
              className="px-6 py-3 bg-slate-900 text-white font-bold text-xs rounded border border-slate-800 hover:bg-slate-850 transition-colors uppercase tracking-wider cursor-pointer"
            >
              See the four arms
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
