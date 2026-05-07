"use client";

import { Hexagon } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#18162e] dark:bg-[#0d0c0b] transition-colors duration-500 pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid lg:grid-cols-4 gap-12 lg:gap-8 mb-20">
          
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 font-semibold tracking-wide text-sm text-white mb-6">
              <Hexagon size={20} className="stroke-[1.5]" />
              <span>FORGEAGENT AI</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              The Autonomous Data Engineering &amp; Analytics Crew. End-to-end AI pipeline tanpa intervensi manusia, powered by AMD Instinct™ MI300X.
            </p>
            <div className="font-mono text-[10px] text-white/40 tracking-widest uppercase">
              BUILD: v2.9.1 · CORE: FORGE_ENGINE
            </div>
          </div>

          <div>
            <h5 className="font-mono text-[10px] text-white tracking-widest uppercase mb-6">System</h5>
            <ul className="space-y-4">
              {["Agent Dashboard", "Pipeline Monitor", "Model Registry", "Logs & Telemetry", "API Access"].map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-white/60 hover:text-lavender transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="font-mono text-[10px] text-white tracking-widest uppercase mb-6">Agents</h5>
            <ul className="space-y-4">
              {["Agent A — Architect", "Agent B — ML Scientist", "Agent C — Strategist", "Crew Configuration", "Deploy Mission"].map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-white/60 hover:text-lavender transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="font-mono text-[10px] text-white tracking-widest uppercase mb-6">Resources</h5>
            <ul className="space-y-4">
              {["Documentation", "Architecture Spec", "AMD MI300X Docs", "GitHub Repository", "Contact Mission Control"].map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-white/60 hover:text-lavender transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-mono text-white/40 tracking-widest uppercase">
          <div>© 2025 FORGEAGENT AI · THE AUTONOMOUS CREW</div>
          <div className="flex gap-8">
            <span>LAT: -0.0236 LONG: 109.3425</span>
            <span className="text-white/80">ALL SYSTEMS NOMINAL</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
