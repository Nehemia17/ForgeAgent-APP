"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Link from "next/link";

const terminalLines = [
  { text: "crew.init()", type: "cmd" },
  { text: "▶ Initializing ForgeAgent AI Crew...", type: "info" },
  { text: "✓ Agent A [Data Architect] ONLINE", type: "success" },
  { text: "✓ Agent B [ML Scientist] ONLINE", type: "success" },
  { text: "✓ Agent C [Insight Strategist] ONLINE", type: "success" },
  { text: "▶ Loading raw dataset: sales_q4.csv", type: "info", delay: 0.5 },
  { text: "▶ Detected: 14,208 rows · 3 anomalies", type: "info" },
  { text: "✓ Schema mapped · Python cleaning code generated", type: "success" },
  { text: "✓ Model selected: XGBoost Regressor", type: "success" },
  { text: "✓ Tuning: R²=0.941 · RMSE=1.24", type: "success" },
  { text: "▶ Generating business report...", type: "info", delay: 0.5 },
  { text: "✓ Report ready: insight_report.pdf", type: "success" }
];

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <section className="relative min-h-[90vh] flex items-center bg-gradient-to-b from-mysteria to-white dark:to-charcoal pt-24 pb-16 overflow-hidden transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-16 items-center z-10">
        
        {/* Text Content */}
        <div className="max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-lavender/80 font-mono text-sm tracking-widest uppercase mb-6 flex items-center gap-4"
          >
            <span className="opacity-50">{"//"}</span>
            Autonomous Data Engineering System
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-[64px] font-medium leading-display text-white/95 tracking-tight mb-8"
          >
            The Autonomous
            <br />
            Data Engineering
            <br />
            <span className="text-white/80">&amp; Analytics Crew</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-lg leading-body text-white/80 mb-10 max-w-md font-normal"
          >
            End-to-end AI pipeline. Zero human intervention. Powered by AMD Instinct™ MI300X. ForgeAgent AI automates the entire data lifecycle — from raw cleaning to strategic business insights.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-6"
          >
            <Link href="/workspace">
              <button className="bg-cream text-charcoal px-8 py-3.5 rounded-sm font-semibold tracking-wide hover:brightness-95 transition-all text-sm">
                INITIALIZE CREW
              </button>
            </Link>
            <button className="text-white/80 hover:text-white transition-colors border-b border-white/20 hover:border-white pb-1 font-medium text-sm">
              View Architecture
            </button>
          </motion.div>
        </div>

        {/* Visual Content (Terminal Mockup) */}
        <motion.div
          initial={{ opacity: 0, x: 20, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-md border border-white/20 bg-mysteria/80 backdrop-blur-md shadow-2xl overflow-hidden h-[400px] flex flex-col"
        >
          <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-white/5 shrink-0">
            <div className="w-2.5 h-2.5 rounded-full bg-parchment/30" />
            <div className="w-2.5 h-2.5 rounded-full bg-parchment/30" />
            <div className="w-2.5 h-2.5 rounded-full bg-parchment/30" />
            <div className="text-white/40 font-mono text-[10px] ml-4">mission_control.sh</div>
          </div>
          
          <div className="p-6 font-mono text-xs leading-loose text-white/80 flex-1 overflow-y-auto">
            {mounted && (
              <motion.div
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: { opacity: 1 },
                  visible: {
                    opacity: 1,
                    transition: { staggerChildren: 0.15 }
                  }
                }}
              >
                {terminalLines.map((line, i) => (
                  <motion.div
                    key={i}
                    variants={{
                      hidden: { opacity: 0, y: 5 },
                      visible: { opacity: 1, y: 0 }
                    }}
                    className={`${line.type === 'info' ? 'text-white/50 mt-4' : ''} ${line.type === 'cmd' ? 'mb-2' : ''}`}
                  >
                    {line.type === 'cmd' && <span className="text-lavender">forge@mi300x:~$ </span>}
                    {line.type === 'success' && <span className="text-white/95">✓ </span>}
                    {line.text}
                  </motion.div>
                ))}
                
                <motion.div
                  variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
                  transition={{ delay: 3 }}
                  className="mt-4"
                >
                  <span className="text-lavender">forge@mi300x:~$</span> 
                  <span className="inline-block w-2 h-4 bg-cream animate-pulse align-middle ml-2" />
                </motion.div>
              </motion.div>
            )}
          </div>
        </motion.div>

      </div>
      
      {/* Decorative gradient overlay at bottom to smoothly transition to white/charcoal */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-white dark:from-charcoal to-transparent pointer-events-none transition-colors duration-500" />
    </section>
  );
}
