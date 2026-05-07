"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const metrics = [
  { label: "DATASETS PROCESSED", value: 14892, unit: "", delta: "+2.4% from last cycle" },
  { label: "AVERAGE MODEL ACCURACY", value: 94.1, unit: "%", delta: "+0.8% this sprint" },
  { label: "PIPELINE THROUGHPUT", value: 5.2, unit: "TB/s", delta: "OPTIMAL BANDWIDTH" },
  { label: "MISSIONS COMPLETED", value: 3091, unit: "", delta: "99.98% success rate" },
];

function AnimatedCounter({ value, unit }: { value: number, unit: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (isInView) {
      const duration = 2000;
      const startTime = performance.now();
      
      const animate = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing out function
        const easeOut = 1 - Math.pow(1 - progress, 3);
        
        setDisplayValue(value * easeOut);
        
        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };
      
      requestAnimationFrame(animate);
    }
  }, [isInView, value]);

  const formattedValue = value % 1 !== 0 
    ? displayValue.toFixed(1) 
    : Math.floor(displayValue).toLocaleString();

  return (
    <div ref={ref} className="text-[36px] font-medium leading-none text-charcoal dark:text-white tracking-tight">
      {formattedValue}<span className="text-[20px] font-normal text-charcoal/60 dark:text-white/60 ml-1">{unit}</span>
    </div>
  );
}

export default function Metrics() {
  return (
    <section id="metrics" className="py-24 bg-white dark:bg-charcoal transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="flex items-center gap-4 text-charcoal/60 dark:text-white/60 font-mono text-sm tracking-widest uppercase mb-6"
          >
            <span className="w-8 h-px bg-charcoal/20 dark:bg-white/20" />
            Performance Telemetry
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
            className="text-[48px] font-medium leading-display text-charcoal dark:text-white tracking-[-1.32px] mb-4"
          >
            Live System Metrics
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2 }}
            className="text-[20px] leading-[1.25] text-charcoal/70 dark:text-white/70 tracking-[-0.4px] max-w-2xl"
          >
            Real-time monitoring of the entire pipeline and AMD MI300X infrastructure.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {metrics.map((metric, i) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: 0.1 * i, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white dark:bg-[#201f1e] border border-parchment dark:border-white/10 rounded-md p-8 relative overflow-hidden group hover:border-charcoal/20 dark:hover:border-white/30 transition-colors"
            >
              <div className="text-[10px] font-mono text-charcoal/40 dark:text-white/40 tracking-widest uppercase mb-6 h-8">
                {"//"} {metric.label}
              </div>
              <AnimatedCounter value={metric.value} unit={metric.unit} />
              <div className="text-[11px] font-mono text-charcoal/60 dark:text-white/60 mt-4 pt-4 border-t border-parchment/50 dark:border-white/10">
                {metric.delta}
              </div>
              
              {/* Subtle visual accent */}
              <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-lavender/5 rounded-full blur-2xl group-hover:bg-lavender/10 dark:group-hover:bg-lavender/20 transition-colors" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
