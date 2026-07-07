"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Terminal, Shield, Gauge, Cpu, CheckCircle } from "lucide-react";
import { smoothScrollTo } from "@/lib/utils";

const DISCORD_URL = "https://discord.gg/65CW2m4ZYy";

const codeLogs = [
  { type: "system", text: "[SYS] Initializing GT Studio resource engine..." },
  { type: "info", text: "[INFO] Registering NUI Callbacks..." },
  { type: "info", text: "[INFO] Connecting MySQL database stream..." },
  { type: "success", text: "[OK] Server thread sync established." },
  { type: "warn", text: "[OPTIMIZER] Warning: High initial Resmon detected: 0.12ms" },
  { type: "optimize", text: "[OPTIMIZER] Injecting microsecond yield loops..." },
  { type: "optimize", text: "[OPTIMIZER] Cleaning unused state vector references..." },
  { type: "success", text: "[OK] Optimization routine completed successfully." },
  { type: "resmon", text: "[STATUS] Resmon stabilized: 0.00ms" },
];

export default function Hero() {
  const [logs, setLogs] = useState<typeof codeLogs>([]);
  const [logIndex, setLogIndex] = useState(0);
  const [resmonVal, setResmonVal] = useState("0.12ms");

  useEffect(() => {
    if (logIndex < codeLogs.length) {
      const timer = setTimeout(() => {
        const nextLog = codeLogs[logIndex];
        setLogs((prev) => [...prev, nextLog].slice(-7)); // keep last 7 logs
        setLogIndex(logIndex + 1);

        if (nextLog.type === "resmon") {
          setResmonVal("0.00ms");
        } else if (nextLog.type === "optimize") {
          setResmonVal("0.02ms");
        }
      }, logIndex === 0 ? 800 : 1200);
      return () => clearTimeout(timer);
    } else {
      // Loop logs after 4 seconds
      const loopTimer = setTimeout(() => {
        setLogs([]);
        setLogIndex(0);
        setResmonVal("0.12ms");
      }, 4000);
      return () => clearTimeout(loopTimer);
    }
  }, [logIndex]);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 pt-28 pb-16 md:pt-36"
    >
      {/* Background Dot & Line grid layout */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="dot-grid absolute inset-0 opacity-[0.4]" />
        <div className="line-grid absolute inset-0 opacity-[0.2]" />
        {/* Soft Technical Glow (minimal, subtle) */}
        <div className="absolute top-1/4 right-1/4 h-[300px] w-[300px] rounded-full bg-neon-cyan/5 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          
          {/* Left Column: Heading & Copy */}
          <div className="text-left lg:col-span-7">
            {/* Minimal technical indicator badge */}
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-6 inline-flex items-center gap-2 border border-white/5 bg-white/[0.02] px-3.5 py-1.5 font-mono text-xs text-text-secondary rounded-md tech-corners"
            >
              <span className="tech-status-dot text-emerald-400" />
              <span>SYS STATUS: ONLINE</span>
              <span className="text-white/10">|</span>
              <span className="text-neon-cyan">v2.1.0-STABLE</span>
            </motion.div>

            {/* Title with sleek, precise design */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-[family-name:var(--font-heading)] text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl"
            >
              GT Studio
              <br />
              <span className="gradient-text">Biến Ý Tưởng FiveM</span>
              <br />
              Của Bạn Thành Hiện Thực.
            </motion.h1>

            {/* Refined Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg"
            >
              Chuyên thiết kế scripts custom, giao diện NUI hiệu năng cao và bộ source server tối ưu hóa sâu với chỉ số resmon ổn định ở mức tuyệt đối: <span className="font-mono text-emerald-400 font-bold bg-emerald-500/5 border border-emerald-500/10 px-2 py-0.5 rounded">0.00ms</span>.
            </motion.p>

            {/* Technical stats boxes (Wireframe Style) */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8 grid grid-cols-3 gap-4 border-t border-b border-white/5 py-6 max-w-lg"
            >
              <div>
                <div className="font-[family-name:var(--font-heading)] text-2xl font-semibold text-white">50+</div>
                <div className="text-xs text-text-muted mt-1 uppercase tracking-wider font-mono">Resources</div>
              </div>
              <div>
                <div className="font-[family-name:var(--font-heading)] text-2xl font-semibold text-emerald-400 font-mono">0.00ms</div>
                <div className="text-xs text-text-muted mt-1 uppercase tracking-wider font-mono">Resmon Avg</div>
              </div>
              <div>
                <div className="font-[family-name:var(--font-heading)] text-2xl font-semibold text-neon-cyan">100%</div>
                <div className="text-xs text-text-muted mt-1 uppercase tracking-wider font-mono">Vouch Rate</div>
              </div>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <button
                onClick={() => smoothScrollTo("products")}
                className="group relative inline-flex items-center gap-2 rounded-lg bg-white text-bg-primary px-6 py-3.5 text-sm font-semibold transition-all duration-200 hover:bg-neon-cyan active:scale-95"
              >
                Xem Sản Phẩm
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
              <a
                href={DISCORD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.02] px-6 py-3.5 text-sm font-semibold text-text-primary transition-all duration-200 hover:border-white/20 hover:bg-white/[0.05]"
              >
                <span>Hỗ Trợ Discord</span>
                <span className="text-text-muted font-normal text-xs font-mono group-hover:text-neon-cyan">/join</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Code & Resmon Console Simulator (Handcrafted Vibe) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 relative w-full"
          >
            <div className="w-full rounded-xl border border-white/5 bg-[#08080c] overflow-hidden shadow-2xl relative">
              {/* Scanline Effect */}
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.03),rgba(0,255,0,0.01),rgba(0,0,255,0.03))] bg-[length:100%_4px,3px_100%] opacity-20" />
              
              {/* Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-[#0d0d12] border-b border-white/5">
                <div className="flex items-center gap-2">
                  <Terminal className="h-3.5 w-3.5 text-neon-cyan" />
                  <span className="font-mono text-xs text-text-secondary select-none font-bold">gt-studio-monitor.lua</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-white/10" />
                  <div className="w-2 h-2 rounded-full bg-white/10" />
                  <div className="w-2 h-2 rounded-full bg-white/10" />
                </div>
              </div>

              {/* Status Header Bar */}
              <div className="grid grid-cols-2 border-b border-white/5 divide-x divide-white/5 bg-[#0a0a0e] px-4 py-2 font-mono text-[10px] text-text-secondary select-none">
                <div className="flex items-center gap-2">
                  <Cpu className="h-3 w-3 text-neon-purple" />
                  <span>ENGINE: ACTIVE</span>
                </div>
                <div className="flex items-center justify-between pl-3">
                  <span className="flex items-center gap-1">
                    <Gauge className="h-3 w-3 text-emerald-400" />
                    RESMON:
                  </span>
                  <span className={`font-bold transition-all duration-300 ${resmonVal === "0.00ms" ? "text-emerald-400" : "text-amber-400"}`}>
                    {resmonVal}
                  </span>
                </div>
              </div>

              {/* Console Logs Area */}
              <div className="p-4 min-h-[220px] font-mono text-[11px] leading-relaxed overflow-hidden bg-[#060609]">
                <div className="space-y-1.5">
                  <AnimatePresence initial={false}>
                    {logs.map((log, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        transition={{ duration: 0.2 }}
                        className={`flex items-start gap-2 ${
                          log.type === "success" ? "text-emerald-400" :
                          log.type === "warn" ? "text-amber-400" :
                          log.type === "optimize" ? "text-neon-cyan" :
                          log.type === "resmon" ? "text-emerald-400 font-bold bg-emerald-950/20 border border-emerald-800/10 px-1.5 py-0.5 rounded inline-block" :
                          "text-text-secondary"
                        }`}
                      >
                        <span className="text-white/20 select-none">{(idx + 1).toString().padStart(2, "0")}</span>
                        <span>{log.text}</span>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                  {logIndex < codeLogs.length && (
                    <div className="flex items-center gap-1.5 text-text-muted mt-1 select-none animate-pulse">
                      <span className="inline-block w-1.5 h-3 bg-neon-cyan" />
                      <span>Optimizing thread vectors...</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Footer technical diagram */}
              <div className="px-4 py-2.5 bg-[#09090d] border-t border-white/5 flex justify-between items-center font-mono text-[9px] text-text-muted select-none">
                <span>BUFFER: 4KB SYNC</span>
                <span>LATENCY: 0.12ms</span>
                <span className="flex items-center gap-1 text-emerald-400">
                  <Shield className="h-2.5 w-2.5" />
                  SECURED
                </span>
              </div>
            </div>
            
            {/* Design detail: Corner crosshair vectors to give blueprint theme */}
            <div className="absolute -top-3 -left-3 font-mono text-white/10 text-lg select-none pointer-events-none">+</div>
            <div className="absolute -bottom-3 -right-3 font-mono text-white/10 text-lg select-none pointer-events-none">+</div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
