"use client";

import { useTheme } from "next-themes";
import { useEffect, useState, useSyncExternalStore } from "react";
import { Moon, Sun, Download } from "lucide-react";
import { useStore } from "@/store/useStore";

const emptySubscribe = () => () => {};

export default function Navbar() {
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, setTheme } = useTheme();
  const { setOtaModalOpen, hasOtaNotification, otaVersion } = useStore();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center p-3 md:p-5 pointer-events-none">
      <div 
        className={`pointer-events-auto flex items-center justify-between px-4 md:px-6 py-2.5 md:py-3 w-full max-w-5xl rounded-2xl transition-colors duration-200 ${
          scrolled 
            ? "skeuo-card bg-[#0c101d] border border-white/10 shadow-[0_16px_36px_rgba(0,0,0,0.85)]" 
            : "bg-[#0a0e1a] border border-white/8 shadow-[0_10px_24px_rgba(0,0,0,0.65)]"
        }`}
      >
        {/* Brand / Logo */}
        <a href="#" className="flex items-center gap-2.5 font-semibold text-base md:text-lg tracking-tight shrink-0 text-white">
          <div className="w-8 h-8 rounded-lg overflow-hidden border border-white/10 bg-[#111726]">
            <img src="/logo.jpg" alt="FocusDefend Logo" width={32} height={32} className="w-full h-full object-cover" />
          </div>
          <span className="hidden sm:inline text-white">
            FocusDefend
          </span>
        </a>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300">
          <a href="#" className="hover:text-white transition-colors">Home</a>
          <a href="#how-it-works" className="hover:text-white transition-colors">How it works</a>
          <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
          <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
        </div>

        {/* Actions Cluster */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Over-The-Air (OTA) Status */}
          <button
            onClick={() => setOtaModalOpen(true)}
            aria-label="Open FocusDefend OTA System Update Center"
            className={`skeuo-pill px-3 py-1.5 rounded-lg text-xs font-medium text-slate-200 hover:text-white flex items-center gap-2 cursor-pointer transition-colors ${
              hasOtaNotification ? "border-emerald-500/40" : ""
            }`}
            title="Open FocusDefend OTA System Update Center"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="hidden sm:inline text-xs font-mono tabular-nums">OTA {otaVersion}</span>
            <span className="text-[11px] font-mono text-emerald-400">
              {hasOtaNotification ? "Update ready" : "Current"}
            </span>
          </button>

          {/* Theme Toggle */}
          {mounted && (
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center skeuo-btn-secondary text-slate-300 hover:text-white transition-colors cursor-pointer"
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            >
              {theme === "dark" ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
            </button>
          )}

          {/* Download APK Button */}
          <a 
            href="/FocusDefend.apk" 
            download="FocusDefend.apk" 
            className="skeuo-btn-primary px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-lg text-xs md:text-sm font-medium text-white inline-flex items-center gap-2 shrink-0 cursor-pointer"
          >
            <Download size={14} className="shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Download APK</span>
            <span className="sm:hidden font-mono">APK</span>
          </a>
        </div>
      </div>
    </nav>
  );
}

