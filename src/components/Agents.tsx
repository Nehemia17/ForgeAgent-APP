"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const agents = [
  {
    id: "// SYS-NODE-001 · DATA_ARCHITECT_MODULE",
    name: "The Data Architect",
    role: "Responsible for data schema mapping, automatic data type detection, and precise Python code generation for raw data cleaning.",
    tasks: [
      "Schema mapping & type detection",
      "Missing value imputation logic",
      "Outlier detection & removal",
      "Auto-generate Python cleaning code"
    ],
    image: "/images/agent_a.png"
  },
  {
    id: "// SYS-NODE-002 · ML_SCIENTIST_MODULE",
    name: "The ML Scientist",
    role: "Selects optimal algorithms, performs automated hyperparameter tuning, and trains the best machine learning model for any given dataset.",
    tasks: [
      "Algorithm selection (Class/Reg/Cluster)",
      "Automated hyperparameter tuning",
      "Cross-validation & model evaluation",
      "Autonomous model training loop"
    ],
    image: "/images/agent_b.png"
  },
  {
    id: "// SYS-NODE-003 · INSIGHT_STRATEGIST_MODULE",
    name: "The Insight Strategist",
    role: "Interprets model outputs and drafts comprehensive business strategy reports in human language that are ready for implementation.",
    tasks: [
      "Model output interpretation",
      "Business strategy report generation",
      "KPI recommendation & forecasting",
      "Executive summary auto-drafting"
    ],
    image: "/images/agent_c.png"
  }
];

export default function Agents() {
  return (
    <section id="the-crew" className="py-24 bg-white dark:bg-charcoal transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="flex items-center gap-4 text-charcoal/60 dark:text-white/60 font-mono text-sm tracking-widest uppercase mb-6"
          >
            <span className="w-8 h-px bg-charcoal/20 dark:bg-white/20" />
            The Crew Roster
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
            className="text-[48px] font-medium leading-display text-charcoal dark:text-white tracking-[-1.32px] mb-4"
          >
            Three Specialized AI Agents
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2 }}
            className="text-[20px] leading-[1.25] text-charcoal/70 dark:text-white/70 tracking-[-0.4px] max-w-2xl"
          >
            Each agent is designed for a specific role within the autonomous data pipeline, collaborating synergistically without human intervention.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {agents.map((agent, i) => (
            <motion.div
              key={agent.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: 0.1 * i, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4, boxShadow: "0 10px 40px -10px rgba(0,0,0,0.05)" }}
              className="bg-white dark:bg-[#201f1e] border border-parchment dark:border-white/10 rounded-md overflow-hidden flex flex-col transition-colors"
            >
              <div className="p-8 flex-1 flex flex-col">
                <div className="text-[10px] font-mono text-charcoal/40 dark:text-white/40 mb-3 uppercase tracking-widest">{agent.id}</div>
                <h3 className="text-[28px] font-medium leading-[1.14] tracking-[-0.63px] text-charcoal dark:text-white mb-4">{agent.name}</h3>
                
                {/* 3D Visual Element */}
                <motion.div 
                  className="w-full aspect-square relative my-6 rounded-md overflow-hidden bg-charcoal/5 dark:bg-white/5 flex items-center justify-center border border-parchment/50 dark:border-white/10"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-tr from-lavender/10 to-transparent mix-blend-overlay z-10" />
                  <Image 
                    src={agent.image} 
                    alt={agent.name} 
                    fill 
                    className="object-cover hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </motion.div>

                <p className="text-base text-charcoal/70 dark:text-white/70 leading-body mb-8">{agent.role}</p>
                
                <ul className="space-y-3">
                  {agent.tasks.map((task, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm text-charcoal/80 dark:text-white/80 leading-body">
                      <span className="text-lavender mt-1 opacity-80">▸</span>
                      {task}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="px-8 py-5 border-t border-parchment/50 dark:border-white/5 bg-[#faf9f8] dark:bg-[#1a1918] flex items-center justify-between transition-colors">
                <span className="text-[11px] font-mono tracking-widest text-charcoal/50 dark:text-white/50">STATUS</span>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-lavender animate-pulse" />
                  <span className="text-[11px] font-mono tracking-wider text-charcoal/80 dark:text-white/80">ONLINE</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
