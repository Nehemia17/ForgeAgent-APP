"use client";

import { motion } from "framer-motion";
import { Cpu } from "lucide-react";
import Image from "next/image";
import { useState, useEffect } from "react";

const specs = [
  { key: "COMPUTE UNITS", val: "304 CU", highlight: true },
  { key: "HBM3 MEMORY", val: "192 GB", highlight: true },
  { key: "MEMORY BANDWIDTH", val: "5.2 TB/s", highlight: true },
  { key: "FP64 PEAK PERFORMANCE", val: "163.4 TFLOPS" },
  { key: "FP8 PEAK PERFORMANCE", val: "2.6 PFLOPS", highlight: true },
  { key: "INTERCONNECT", val: "Infinity Fabric™ 3.0" },
  { key: "TDP", val: "750W" },
  { key: "ARCHITECTURE", val: "CDNA 3™ APU", highlight: true },
];

export default function Infrastructure() {
  const [utilization, setUtilization] = useState(94.7);
  const [temperature, setTemperature] = useState(68);
  const [power, setPower] = useState(712);

  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate live fluctuating telemetry data
      setUtilization((prev) => {
        const change = (Math.random() * 2 - 1) * 1.5;
        const newVal = prev + change;
        return Math.min(Math.max(newVal, 88.0), 99.9);
      });
      
      setTemperature((prev) => {
        const change = (Math.random() * 2 - 1) * 0.5;
        const newVal = prev + change;
        return Math.min(Math.max(newVal, 65), 75);
      });
      
      setPower((prev) => {
        const change = (Math.random() * 2 - 1) * 15;
        const newVal = prev + change;
        return Math.min(Math.max(newVal, 650), 750);
      });
    }, 1500); // Update every 1.5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="infrastructure" className="py-24 bg-mysteria dark:bg-[#111010] transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="flex items-center gap-4 text-white/60 font-mono text-sm tracking-widest uppercase mb-6"
          >
            <span className="w-8 h-px bg-white/20" />
            Hardware Infrastructure
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
            className="text-[48px] font-medium leading-display text-white tracking-[-1.32px] mb-4"
          >
            Powered by AMD Instinct™ MI300X
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2 }}
            className="text-[20px] leading-[1.25] text-white/70 tracking-[-0.4px] max-w-2xl"
          >
            Next-generation GPU architecture with 192GB HBM3 memory, optimized for enterprise-scale AI workloads and data analytics.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Spec Sheet Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="bg-charcoal/40 dark:bg-white/5 border border-white/10 rounded-md overflow-hidden backdrop-blur-sm"
          >
            <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-white/5">
              <span className="font-mono text-xs tracking-widest text-lavender uppercase">AMD INSTINCT™ MI300X · SPEC SHEET</span>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cream animate-pulse" />
                <span className="font-mono text-[10px] text-white/50 tracking-wider">ACTIVE</span>
              </div>
            </div>
            <div className="flex flex-col">
              {specs.map((spec, i) => (
                <div key={spec.key} className={`flex justify-between items-center px-6 py-3.5 text-sm ${i !== specs.length - 1 ? 'border-b border-white/5' : ''}`}>
                  <span className="font-mono text-white/50 tracking-wide">{spec.key}</span>
                  <span className={`font-mono ${spec.highlight ? 'text-white' : 'text-white/70'}`}>{spec.val}</span>
                </div>
              ))}
              <div className="flex justify-between items-center px-6 py-3.5 text-sm border-t border-white/10 bg-white/5">
                <span className="font-mono text-white/50 tracking-wide">PIPELINE STATUS</span>
                <span className="font-mono text-lavender">ALL SYSTEMS GO</span>
              </div>
            </div>
          </motion.div>

          {/* Visual GPU Element with Live Telemetry */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center"
          >
            <div className="relative w-64 h-64 rounded-md bg-charcoal/20 dark:bg-white/5 flex items-center justify-center mb-8 overflow-hidden group shadow-2xl">
              <motion.div
                animate={{ y: [0, -8, 0], rotateX: [0, 5, 0], rotateY: [0, -5, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="relative w-full h-full"
              >
                <div className="absolute inset-0 bg-mysteria/20 dark:bg-black/20 mix-blend-overlay z-10" />
                <Image 
                  src="/images/gpu.png" 
                  alt="AMD Instinct MI300X 3D Visual" 
                  fill 
                  className="object-cover scale-110"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-tr from-lavender/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-20 pointer-events-none" />
            </div>
            
            <div className="grid grid-cols-3 gap-12 w-full max-w-sm">
              <div className="flex flex-col items-center">
                <div className="text-[28px] font-medium text-white tracking-tight mb-1 tabular-nums">
                  {utilization.toFixed(1)}<span className="text-sm text-white/50 ml-0.5">%</span>
                </div>
                <div className="text-[10px] font-mono text-white/40 tracking-widest">GPU UTIL</div>
              </div>
              <div className="flex flex-col items-center">
                <div className="text-[28px] font-medium text-white tracking-tight mb-1 tabular-nums">
                  {temperature.toFixed(0)}<span className="text-sm text-white/50 ml-0.5">°C</span>
                </div>
                <div className="text-[10px] font-mono text-white/40 tracking-widest">TEMP</div>
              </div>
              <div className="flex flex-col items-center">
                <div className="text-[28px] font-medium text-white tracking-tight mb-1 tabular-nums">
                  {power.toFixed(0)}<span className="text-sm text-white/50 ml-0.5">W</span>
                </div>
                <div className="text-[10px] font-mono text-white/40 tracking-widest">POWER</div>
              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
