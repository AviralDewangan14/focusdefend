"use client";

import { useStore } from "@/store/useStore";
import { Download, RefreshCw } from "lucide-react";

export default function Footer() {
  const { setOtaModalOpen, otaVersion } = useStore();

  return (
    <footer className="w-full bg-[#050814] border-t border-white/10 pt-16 pb-12 px-6 text-white z-20 relative">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-12">
        <div className="md:w-5/12 space-y-4">
          <div className="flex items-center gap-2.5 font-semibold text-xl tracking-tight">
            <div className="w-8 h-8 rounded-lg overflow-hidden border border-white/10 bg-[#111726]">
              <img src="/logo.jpg" alt="FocusDefend Logo" width={32} height={32} className="w-full h-full object-cover" />
            </div>
            <span>FocusDefend</span>
          </div>
          
          <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
            Where learning unlocks freedom. Parental control and study-gating system engineered natively for Android.
          </p>

          {/* System Telemetry */}
          <div className="skeuo-well p-3 rounded-xl flex items-center justify-between max-w-xs border border-white/8">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="text-xs font-mono text-slate-300 tabular-nums">OTA Server: {otaVersion} Online</span>
            </div>
            <button
              onClick={() => setOtaModalOpen(true)}
              className="text-xs font-mono text-indigo-400 hover:text-indigo-300 underline cursor-pointer"
            >
              Open OTA Hub
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-12 sm:gap-20">
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-medium text-slate-400 mb-1">Product</h4>
            <a href="#how-it-works" className="text-sm text-slate-300 hover:text-white transition-colors">How it works</a>
            <a href="#pricing" className="text-sm text-slate-300 hover:text-white transition-colors">Pricing &amp; plans</a>
            <a href="#faq" className="text-sm text-slate-300 hover:text-white transition-colors">System FAQ</a>
            <button 
              onClick={() => setOtaModalOpen(true)} 
              className="text-left text-sm text-indigo-400 hover:text-indigo-300 transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <RefreshCw size={13} strokeWidth={1.75} />
              <span>OTA update center</span>
            </button>
          </div>
          
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-medium text-slate-400 mb-1">Downloads</h4>
            <a 
              href="/FocusDefend.apk" 
              download="FocusDefend.apk" 
              className="text-sm text-emerald-400 hover:text-emerald-300 transition-colors flex items-center gap-1.5"
            >
              <Download size={13} strokeWidth={1.75} />
              <span>Download FocusDefend.apk</span>
            </a>
            <a href="https://focusdefend.vercel.app" className="text-sm text-slate-300 hover:text-white transition-colors">Production web app</a>
            <span className="text-xs font-mono text-slate-500">Target: Android 10–15 (ARM64)</span>
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-medium text-slate-400 mb-1">Project</h4>
            <span className="text-xs text-slate-400">BIC 2.0 Presentation</span>
            <span className="text-xs text-slate-400">Team: Aviral, Ojas, Jisan</span>
            <span className="text-xs text-slate-400">Mentor: Naveen Verma</span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-mono text-slate-500">
        <p>&copy; {new Date().getFullYear()} FocusDefend. All rights reserved.</p>
        <p className="flex items-center gap-2">
          <span>Engineered for Android users worldwide</span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/70" />
        </p>
      </div>
    </footer>
  );
}

