"use client";

import { motion } from "framer-motion";
import { Database, FileCode2, Cpu, CheckCircle2, FileText } from "lucide-react";

const stages = [
  { num: "01", icon: Database, title: "DATA INGEST", desc: "Raw data loading CSV · API · DB", agent: "AGENT A" },
  { num: "02", icon: FileCode2, title: "SCHEMA MAP", desc: "Type detection & Structure analysis", agent: "AGENT A" },
  { num: "03", icon: Cpu, title: "ML TRAIN", desc: "Auto algo select & Hyperparameter tune", agent: "AGENT B" },
  { num: "04", icon: CheckCircle2, title: "EVALUATE", desc: "Cross-validation & Metric scoring", agent: "AGENT B" },
  { num: "05", icon: FileText, title: "INSIGHT REPORT", desc: "Business strategy in human language", agent: "AGENT C" },
];

export default function Pipeline() {
  return (
    <section id="pipeline" className="py-24 bg-[#faf9f8] dark:bg-[#1f1e1d] border-y border-parchment/50 dark:border-white/5 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="flex items-center gap-4 text-charcoal/60 dark:text-white/60 font-mono text-sm tracking-widest uppercase mb-6"
          >
            <span className="w-8 h-px bg-charcoal/20 dark:bg-white/20" />
            Workflow Architecture
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
            className="text-[48px] font-medium leading-display text-charcoal dark:text-white tracking-[-1.32px] mb-4"
          >
            End-to-End Autonomous Pipeline
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2 }}
            className="text-[20px] leading-[1.25] text-charcoal/70 dark:text-white/70 tracking-[-0.4px] max-w-2xl"
          >
            Five autonomous execution stages from raw data to business insights — zero human checkpoint required.
          </motion.p>
        </div>

        <div className="relative mt-16">
          <div className="absolute top-1/2 left-0 right-0 h-px bg-parchment dark:bg-white/10 -translate-y-1/2 hidden lg:block" />
          
          <div className="grid lg:grid-cols-5 gap-6 lg:gap-0 relative z-10">
            {stages.map((stage, i) => (
              <motion.div
                key={stage.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: 0.1 * i, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white dark:bg-[#1f1e1d] lg:bg-transparent lg:dark:bg-transparent border lg:border-none border-parchment dark:border-white/10 rounded-md p-6 lg:p-0 flex flex-col items-center text-center group transition-colors"
              >
                <div className="text-[10px] font-mono text-charcoal/40 dark:text-white/40 tracking-widest mb-4">STAGE {stage.num}</div>
                <div className="w-16 h-16 bg-white dark:bg-[#2a2928] border border-parchment dark:border-white/10 rounded-sm shadow-sm flex items-center justify-center mb-6 group-hover:-translate-y-1 transition-all duration-300 relative z-10">
                  <stage.icon className="w-6 h-6 text-charcoal dark:text-white/80" strokeWidth={1.5} />
                </div>
                <h4 className="text-[14px] font-semibold text-charcoal dark:text-white tracking-wide uppercase mb-2">{stage.title}</h4>
                <p className="text-sm text-charcoal/60 dark:text-white/60 leading-body max-w-[180px] mb-4 h-10">{stage.desc}</p>
                <div className="text-[10px] font-mono border border-parchment dark:border-white/10 px-2 py-1 rounded-sm text-charcoal/50 dark:text-white/50 bg-[#faf9f8] dark:bg-[#2a2928] transition-colors">
                  {stage.agent}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
