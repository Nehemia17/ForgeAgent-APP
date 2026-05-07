"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Hexagon, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import Link from "next/link";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
    return scrollY.on("change", (latest) => {
      setIsScrolled(latest > 50);
    });
  }, [scrollY]);

  // For light mode, we transition from transparent to white
  const bgLight = useTransform(scrollY, [0, 100], ["rgba(255, 255, 255, 0)", "rgba(255, 255, 255, 0.98)"]);
  const textLight = useTransform(scrollY, [0, 100], ["rgba(255, 255, 255, 1)", "rgba(41, 40, 39, 1)"]);
  
  // For dark mode, we transition from transparent to dark charcoal
  const bgDark = useTransform(scrollY, [0, 100], ["rgba(41, 40, 39, 0)", "rgba(41, 40, 39, 0.98)"]);
  const textDark = useTransform(scrollY, [0, 100], ["rgba(255, 255, 255, 1)", "rgba(255, 255, 255, 1)"]);

  const isDark = theme === "dark";
  const backgroundColor = mounted && isDark ? bgDark : bgLight;
  const textColor = mounted && isDark ? textDark : textLight;

  return (
    <motion.nav
      style={{ backgroundColor }}
      className="fixed top-0 left-0 right-0 z-50 transition-shadow duration-300 backdrop-blur-md"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className={`border-b ${isScrolled ? 'border-parchment dark:border-white/10' : 'border-white/10'} transition-colors duration-300`}>
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <motion.div style={{ color: textColor }} className="flex items-center gap-2 font-semibold tracking-wide text-sm">
            <Hexagon size={20} className="stroke-[1.5]" />
            <span>FORGEAGENT AI</span>
          </motion.div>

          <div className="hidden md:flex items-center gap-8">
            {["The Crew", "Pipeline", "Metrics", "Infrastructure"].map((item) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                style={{ color: textColor }}
                className="text-base font-medium opacity-80 hover:opacity-100 transition-opacity"
                whileHover={{ y: -1 }}
              >
                {item}
              </motion.a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            {mounted && (
              <button
                onClick={() => setTheme(isDark ? "light" : "dark")}
                className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                aria-label="Toggle Theme"
              >
                {isDark ? (
                  <Sun size={20} className="text-white" />
                ) : (
                  <motion.div style={{ color: textColor }}>
                    <Moon size={20} />
                  </motion.div>
                )}
              </button>
            )}
            
            <Link href="/workspace">
              <button className="bg-cream text-charcoal px-5 py-2 rounded-sm text-sm font-semibold tracking-wide shadow-sm hover:brightness-95 transition-all">
                DEPLOY CREW
              </button>
            </Link>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
