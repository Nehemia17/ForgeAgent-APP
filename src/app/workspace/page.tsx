"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ChevronLeft, 
  Play, 
  Database, 
  FileCode2, 
  Cpu, 
  CheckCircle2, 
  FileText,
  Loader2,
  Terminal as TerminalIcon,
  Settings,
  AlertCircle,
  Upload,
  File as FileIcon,
  Download,
  Shield,
  Wifi,
  WifiOff
} from "lucide-react";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const stages = [
  { id: "ingest", icon: Database, title: "DATA INGEST", desc: "Loading raw dataset" },
  { id: "schema", icon: FileCode2, title: "SCHEMA MAP", desc: "Analyzing structure" },
  { id: "train", icon: Cpu, title: "ML TRAIN", desc: "Training on MI300X" },
  { id: "eval", icon: CheckCircle2, title: "EVALUATE", desc: "Scoring metrics" },
  { id: "report", icon: FileText, title: "INSIGHT", desc: "Finalizing report" },
];

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000";

export default function Workspace() {
  const [currentStageIndex, setCurrentStageIndex] = useState(-1);
  const [status, setStatus] = useState("idle"); // idle, running, completed, error
  const [logs, setLogs] = useState<string[]>([]);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [results, setResults] = useState<any>(null);
  const [backendOnline, setBackendOnline] = useState<boolean | null>(null); // null = checking
  const logEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const addLog = (msg: string) => {
    setLogs((prev) => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`]);
  };

  // Health check: ping backend on mount and every 30s
  useEffect(() => {
    const checkHealth = async () => {
      try {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 5000);
        const res = await fetch(`${BACKEND_URL}/health`, { signal: controller.signal });
        clearTimeout(timeout);
        setBackendOnline(res.ok);
      } catch {
        setBackendOnline(false);
      }
    };
    checkHealth();
    const interval = setInterval(checkHealth, 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const runPipeline = async () => {
    if (!selectedFile) return;

    try {
      setStatus("running");
      setLogs([]);
      setResults(null);
      setCurrentStageIndex(0);
      
      addLog(`Uploading ${selectedFile.name}...`);
      
      // 1. Upload File
      const formData = new FormData();
      formData.append("file", selectedFile);
      
      const uploadRes = await fetch(`${BACKEND_URL}/upload`, {
        method: "POST",
        body: formData,
      });
      
      if (!uploadRes.ok) throw new Error("Upload failed");
      
      const uploadData = await uploadRes.json();
      addLog(`File uploaded successfully. Path: ${uploadData.file_path}`);
      
      // 2. Connect to SSE
      const eventSource = new EventSource(`${BACKEND_URL}/forge?file_path=${encodeURIComponent(uploadData.file_path)}`);
      
      eventSource.addEventListener("forge_log", (event: MessageEvent) => {
        const data = JSON.parse(event.data);
        addLog(`${data.agent}: ${data.message}`);
        
        // Map Agent/Status to UI Stages
        if (data.agent === "Architect") setCurrentStageIndex(1);
        if (data.agent === "Scientist") {
           if (data.status === "training") setCurrentStageIndex(2);
           if (data.status === "completed") setCurrentStageIndex(3);
        }
        if (data.agent === "Strategist") setCurrentStageIndex(4);
        
        if (data.status === "completed" && data.agent === "System") {
          setStatus("completed");
          setResults(data.data);
          eventSource.close();
        }
        
        if (data.status === "error") {
          setStatus("error");
          addLog(`ERROR: ${data.message}`);
          eventSource.close();
        }
      });

      eventSource.onerror = (err) => {
        console.error("SSE Error:", err);
        addLog("Connection lost. Retrying or aborted.");
        eventSource.close();
      };

    } catch (err: any) {
      setStatus("error");
      addLog(`Critical Error: ${err.message}`);
    }
  };

  const handleDownload = async () => {
    if (!results) return;
    
    addLog("Generating PDF Document...");
    try {
      const html2canvas = (await import("html2canvas")).default;
      const jsPDF = (await import("jspdf")).default;
      
      const element = document.getElementById("pdf-report-container");
      if (!element) throw new Error("Report container not found");

      // Temporarily make it visible for capture (off-screen)
      element.parentElement!.classList.remove("hidden");
      element.parentElement!.style.position = "absolute";
      element.parentElement!.style.left = "-9999px";

      const canvas = await html2canvas(element, {
        scale: 2, 
        useCORS: true,
        logging: false,
        backgroundColor: "#ffffff"
      });
      
      // Hide again
      element.parentElement!.style.position = "";
      element.parentElement!.style.left = "";
      element.parentElement!.classList.add("hidden");

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4"
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
      const ratio = pdfWidth / imgWidth;
      const totalPdfHeight = imgHeight * ratio;

      let heightLeft = totalPdfHeight;
      let position = 0;

      // Add first page
      pdf.addImage(imgData, "PNG", 0, position, pdfWidth, totalPdfHeight);
      heightLeft -= pageHeight;

      // Add subsequent pages if needed
      while (heightLeft > 0) {
        position -= pageHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, pdfWidth, totalPdfHeight);
        heightLeft -= pageHeight;
      }

      pdf.save(`ForgeAgent_Mission_Report_${new Date().getTime()}.pdf`);
      
      addLog("PDF successfully downloaded.");
    } catch (error) {
      console.error("Error generating PDF:", error);
      addLog("Failed to generate PDF. Check console.");
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-charcoal text-charcoal dark:text-white flex flex-col font-sans transition-colors duration-500">
      
      {/* Workspace Header */}
      <header className="h-16 border-b border-parchment dark:border-white/10 flex items-center justify-between px-6 bg-white/50 dark:bg-charcoal/50 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <Link href="/">
            <button className="p-2 hover:bg-black/5 dark:hover:bg-white/5 rounded-full transition-colors">
              <ChevronLeft size={20} />
            </button>
          </Link>
          <div className="h-6 w-px bg-parchment dark:bg-white/10" />
          <div className="flex items-center gap-2 font-semibold text-sm tracking-tight">
            <span className="text-lavender">FORGEAGENT</span>
            <span className="opacity-40">/</span>
            <span>MISSION_CONTROL</span>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className={`hidden md:flex items-center gap-2 px-3 py-1 border rounded-sm text-[10px] font-mono uppercase tracking-widest transition-colors duration-500 ${
            backendOnline === null
              ? "bg-yellow-500/10 border-yellow-500/20 text-yellow-500"
              : backendOnline
                ? "bg-lavender/10 border-lavender/20 text-lavender"
                : "bg-red-500/10 border-red-500/20 text-red-400"
          }`}>
            {backendOnline === null ? (
              <><Loader2 size={10} className="animate-spin" /> Checking...</>
            ) : backendOnline ? (
              <><div className="w-1.5 h-1.5 rounded-full bg-lavender animate-pulse" /> System: MI300X_ACTIVE</>
            ) : (
              <><WifiOff size={10} /> System: STANDBY</>
            )}
          </div>
          <button className="p-2 hover:bg-black/5 dark:hover:bg-white/5 rounded-full transition-colors">
            <Settings size={18} />
          </button>
        </div>
      </header>

      <main className="flex-1 flex flex-col lg:flex-row overflow-hidden relative">
        
        {/* Standby Overlay — shown when backend is offline */}
        <AnimatePresence>
          {backendOnline === false && status === "idle" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-40 bg-white/80 dark:bg-charcoal/90 backdrop-blur-md flex items-center justify-center"
            >
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-lg text-center px-8"
              >
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="w-20 h-20 mx-auto mb-8 rounded-2xl bg-gradient-to-br from-lavender/20 to-amethyst/10 border border-lavender/20 flex items-center justify-center"
                >
                  <Shield size={36} className="text-lavender" />
                </motion.div>

                <h2 className="text-2xl font-bold tracking-tight text-charcoal dark:text-white mb-3">
                  AI Agents in Standby Mode
                </h2>
                <p className="text-sm text-charcoal/60 dark:text-white/60 leading-relaxed mb-6 max-w-sm mx-auto">
                  The AMD MI300X GPU infrastructure is currently offline to conserve resources. 
                  The system will be fully operational during the live demo session.
                </p>

                <div className="flex items-center justify-center gap-3 mb-8">
                  <div className="flex items-center gap-2 px-4 py-2 bg-lavender/10 border border-lavender/20 rounded-full">
                    <div className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                    <span className="text-[10px] font-mono text-lavender uppercase tracking-widest">
                      Awaiting GPU Connection
                    </span>
                  </div>
                </div>

                <div className="space-y-3 text-left max-w-xs mx-auto">
                  {[
                    { label: "Frontend", status: "Online", online: true },
                    { label: "FastAPI Backend", status: "Offline", online: false },
                    { label: "vLLM Inference", status: "Offline", online: false },
                    { label: "AMD MI300X GPU", status: "Standby", online: false },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center justify-between text-xs px-4 py-2.5 rounded-md bg-black/[0.02] dark:bg-white/[0.03] border border-parchment/50 dark:border-white/5">
                      <span className="font-medium text-charcoal/70 dark:text-white/70">{item.label}</span>
                      <div className="flex items-center gap-2">
                        <div className={`w-1.5 h-1.5 rounded-full ${item.online ? "bg-green-400" : "bg-charcoal/20 dark:bg-white/20"}`} />
                        <span className={`font-mono text-[10px] tracking-wider ${item.online ? "text-green-600 dark:text-green-400" : "text-charcoal/40 dark:text-white/40"}`}>
                          {item.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <p className="mt-8 text-[10px] font-mono text-charcoal/30 dark:text-white/30 tracking-widest uppercase">
                  Auto-checking every 30 seconds
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Left Sidebar: Controls */}
        <aside className="w-full lg:w-80 border-r border-parchment dark:border-white/10 p-6 flex flex-col gap-8 bg-[#faf9f8] dark:bg-[#1a1918] transition-colors">
          <div>
            <h3 className="text-[10px] font-mono text-charcoal/40 dark:text-white/40 tracking-widest uppercase mb-4">Data Input</h3>
            
            <input 
              type="file" 
              accept=".csv" 
              className="hidden" 
              ref={fileInputRef} 
              onChange={handleFileChange}
            />
            
            <button 
              onClick={() => fileInputRef.current?.click()}
              className={`w-full aspect-video border-2 border-dashed rounded-md flex flex-col items-center justify-center gap-3 transition-all ${
                selectedFile ? "border-lavender bg-lavender/5" : "border-parchment dark:border-white/10 hover:border-lavender/50"
              }`}
            >
              {selectedFile ? (
                <>
                  <FileIcon className="text-lavender" size={32} />
                  <div className="text-[10px] font-mono text-center px-4 truncate w-full">{selectedFile.name}</div>
                </>
              ) : (
                <>
                  <Upload className="text-charcoal/20 dark:text-white/20" size={32} />
                  <div className="text-[10px] font-mono text-charcoal/40 dark:text-white/40 uppercase tracking-widest">Upload CSV</div>
                </>
              )}
            </button>

            {selectedFile && (
              <button 
                onClick={() => setSelectedFile(null)}
                className="w-full mt-2 text-[9px] font-mono text-center text-charcoal/40 dark:text-white/40 uppercase hover:text-red-500 transition-colors"
              >
                Remove File
              </button>
            )}
          </div>

          <div className="mt-auto">
            <button
              onClick={runPipeline}
              disabled={status === "running" || !selectedFile}
              className={`w-full flex items-center justify-center gap-3 py-4 rounded-sm font-semibold tracking-wide transition-all ${
                status === "running" || !selectedFile
                  ? "bg-parchment dark:bg-white/10 text-charcoal/40 dark:text-white/40 cursor-not-allowed"
                  : "bg-mysteria text-white hover:brightness-110 shadow-lg shadow-lavender/10"
              }`}
            >
              {status === "running" ? (
                <>
                  <Loader2 className="animate-spin" size={18} />
                  AGENT RUNNING...
                </>
              ) : (
                <>
                  <Play size={18} />
                  INITIALIZE CREW
                </>
              )}
            </button>
          </div>
        </aside>

        {/* Right Section: Workspace Area */}
        <section className="flex-1 flex flex-col bg-white dark:bg-charcoal transition-colors">
          
          {/* Top Half: Visual Workflow */}
          <div className="flex-1 p-8 flex flex-col items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none" style={{ backgroundImage: "radial-gradient(circle, currentColor 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
            
            <div className="relative w-full max-w-4xl">
              <div className="absolute top-1/2 left-0 right-0 h-px bg-parchment dark:bg-white/10 -translate-y-1/2" />
              
              {/* Animated Progress Line */}
              <div className="absolute top-7 left-[10%] right-[10%] h-[2px] bg-parchment/50 dark:bg-white/5 z-0 overflow-hidden rounded-full">
                <motion.div 
                  className="h-full bg-lavender shadow-[0_0_8px_rgba(203,183,251,0.8)]"
                  initial={{ width: "0%" }}
                  animate={{ 
                    width: status === "completed" ? "100%" : 
                           currentStageIndex >= 0 ? `${(currentStageIndex / (stages.length - 1)) * 100}%` : "0%"
                  }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                />
              </div>

              <div className="grid grid-cols-5 gap-4 relative z-10">
                {stages.map((stage, i) => {
                  const isActive = currentStageIndex === i && status !== "completed";
                  const isCompleted = currentStageIndex > i || status === "completed";
                  
                  return (
                    <div key={stage.id} className="flex flex-col items-center">
                      <motion.div
                        animate={isActive ? { scale: [1, 1.1, 1], borderColor: ["rgba(203, 183, 251, 0.3)", "rgba(203, 183, 251, 1)", "rgba(203, 183, 251, 0.3)"] } : {}}
                        transition={{ duration: 2, repeat: Infinity }}
                        className={`relative w-14 h-14 rounded-sm border flex items-center justify-center bg-white dark:bg-[#201f1e] shadow-sm transition-colors duration-500 ${
                          isCompleted ? "border-lavender bg-lavender/10" : isActive ? "border-lavender" : "border-parchment dark:border-white/10"
                        }`}
                      >
                        {isActive && (
                          <motion.div 
                            className="absolute inset-0 border border-lavender rounded-sm"
                            initial={{ opacity: 1, scale: 1 }}
                            animate={{ opacity: 0, scale: 1.4 }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                          />
                        )}
                        <stage.icon 
                          size={22} 
                          className={`transition-colors duration-500 ${isCompleted || isActive ? "text-lavender" : "text-charcoal/20 dark:text-white/20"}`} 
                          strokeWidth={1.5}
                        />
                      </motion.div>
                      <div className="mt-4 text-center">
                        <div className={`text-[10px] font-bold tracking-widest transition-colors ${isCompleted || isActive ? "text-charcoal dark:text-white" : "text-charcoal/20 dark:text-white/20"}`}>
                          {stage.title}
                        </div>
                        <div className="text-[9px] font-mono text-charcoal/40 dark:text-white/40 mt-1 uppercase">
                          {isActive ? "ACTIVE" : isCompleted ? "DONE" : "WAITING"}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Results/Status Card */}
            <AnimatePresence mode="wait">
              {status === "completed" && results ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-8 p-8 border border-lavender bg-lavender/5 rounded-md max-w-2xl w-full backdrop-blur-md relative overflow-hidden"
                >
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 bg-lavender rounded-full flex items-center justify-center text-mysteria">
                        <CheckCircle2 size={24} />
                      </div>
                      <h3 className="text-xl font-bold tracking-tight">PIPELINE SUCCESSFUL</h3>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                      <div className="space-y-4">
                        <h4 className="text-[10px] font-mono opacity-50 tracking-widest uppercase">// Agent Outputs</h4>
                        <div className="p-4 bg-white/5 border border-white/10 rounded-sm text-xs leading-relaxed h-56 overflow-y-auto custom-scrollbar">
                          <div className="prose prose-invert prose-sm max-w-none prose-headings:text-lavender prose-headings:font-semibold prose-a:text-lavender prose-strong:text-lavender/80">
                            <ReactMarkdown remarkPlugins={[remarkGfm]}>
                              {`**CLEANING REPORT:**\n\n${results.cleaning_report}\n\n---\n\n**MODEL CARD:**\n\n${results.model_card}`}
                            </ReactMarkdown>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h4 className="text-[10px] font-mono opacity-50 tracking-widest uppercase">// Executive Summary</h4>
                        <div className="p-4 bg-white/5 border border-white/10 rounded-sm text-xs leading-relaxed h-56 overflow-y-auto custom-scrollbar">
                          <div className="prose prose-invert prose-sm max-w-none prose-headings:text-lavender prose-headings:font-semibold prose-a:text-lavender prose-strong:text-white">
                            <ReactMarkdown remarkPlugins={[remarkGfm]}>
                              {results.executive_summary}
                            </ReactMarkdown>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-8 flex gap-4">
                      <button 
                        onClick={handleDownload}
                        className="flex-1 flex items-center justify-center gap-2 bg-mysteria text-white py-3 rounded-sm text-[10px] font-bold tracking-widest uppercase hover:brightness-125 transition-all shadow-[0_0_15px_rgba(203,183,251,0.2)]"
                      >
                        <Download size={14} />
                        DOWNLOAD REPORT
                      </button>
                      <button 
                        onClick={() => { setStatus("idle"); setCurrentStageIndex(-1); setLogs([]); setSelectedFile(null); }}
                        className="px-6 py-3 border border-parchment dark:border-white/10 rounded-sm text-[10px] font-bold tracking-widest uppercase hover:bg-black/5 dark:hover:bg-white/5 transition-all"
                      >
                        NEW MISSION
                      </button>
                    </div>
                  </div>
                </motion.div>
              ) : status === "error" ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-8 p-6 border border-red-500/30 bg-red-500/5 rounded-sm max-w-md w-full"
                >
                   <div className="flex items-center gap-3 text-red-500 mb-2">
                     <AlertCircle size={20} />
                     <h4 className="text-sm font-bold uppercase tracking-tight">System Error</h4>
                   </div>
                   <p className="text-xs opacity-70">Check console logs for details. Is the FastAPI backend running?</p>
                </motion.div>
              ) : currentStageIndex !== -1 ? (
                <motion.div
                  key={currentStageIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-16 p-6 border border-parchment dark:border-white/10 rounded-sm max-w-md w-full bg-[#faf9f8] dark:bg-[#1a1918] transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-lavender/10 rounded-sm">
                      <AlertCircle size={20} className="text-lavender" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold mb-1 uppercase tracking-tight">{stages[currentStageIndex].title} IN PROGRESS</h4>
                      <p className="text-xs text-charcoal/60 dark:text-white/60 leading-relaxed">
                        Agents are actively processing your data on AMD hardware.
                      </p>
                    </div>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>

          {/* Bottom Half: Console / Logs */}
          <div className="h-64 border-t border-parchment dark:border-white/10 bg-[#faf9f8] dark:bg-[#11100f] flex flex-col transition-colors">
            <div className="h-10 border-b border-parchment dark:border-white/10 px-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2 text-[10px] font-mono text-charcoal/40 dark:text-white/40 tracking-widest uppercase">
                <TerminalIcon size={12} />
                Real-Time Execution Log
              </div>
            </div>
            <div className="flex-1 p-4 font-mono text-[11px] leading-relaxed overflow-y-auto">
              {logs.length === 0 ? (
                <div className="text-charcoal/20 dark:text-white/20 h-full flex items-center justify-center uppercase tracking-widest italic">
                  Waiting for data initialization...
                </div>
              ) : (
                <>
                  {logs.map((log, i) => (
                    <motion.div key={i} initial={{ opacity: 0, x: -5 }} animate={{ opacity: 1, x: 0 }} className="mb-1 flex gap-3">
                      <span className="text-lavender/50 shrink-0">▸</span>
                      <span className={log.includes("COMPLETED") || log.includes("successfully") ? "text-lavender font-bold" : "text-charcoal/70 dark:text-white/70"}>
                        {log}
                      </span>
                    </motion.div>
                  ))}
                  <div ref={logEndRef} />
                </>
              )}
            </div>
          </div>
        </section>

      </main>

      {/* Hidden Printable Report for PDF Generation */}
      {status === "completed" && results && (
        <div className="hidden">
          <div 
            id="pdf-report-container" 
            className="bg-white text-black p-12 w-[800px] max-w-none font-sans"
          >
            <div className="flex items-center gap-4 mb-8 border-b-2 border-lavender pb-6">
              <Database size={40} className="text-amethyst" />
              <div>
                <h1 className="text-4xl font-bold text-mysteria m-0 tracking-tight">ForgeAgent AI</h1>
                <p className="text-gray-500 m-0 text-sm tracking-widest uppercase mt-1">Autonomous Mission Report</p>
              </div>
              <div className="ml-auto text-right text-xs text-gray-400">
                <div className="font-mono">{new Date().toLocaleString()}</div>
                <div className="font-mono">Sys: MI300X_ACTIVE</div>
              </div>
            </div>
            
            <div className="prose prose-sm max-w-none prose-headings:text-mysteria prose-h2:text-amethyst prose-h2:border-b-2 prose-h2:border-gray-100 prose-h2:pb-2 prose-table:border prose-th:bg-gray-50 prose-td:border-t prose-a:text-lavender">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {`## Agent Output Data\n\n### CLEANING REPORT\n${results.cleaning_report}\n\n---\n\n### MODEL CARD\n${results.model_card}\n\n---\n\n## Executive Summary\n\n${results.executive_summary}`}
              </ReactMarkdown>
            </div>
            
            <div className="mt-16 pt-6 border-t text-center text-xs text-gray-400 font-mono tracking-widest uppercase">
              Generated by ForgeAgent AI Pipeline
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
