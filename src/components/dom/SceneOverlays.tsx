"use client";

import { Download, RefreshCw } from "lucide-react";
import { useStore } from "@/store/useStore";

export default function SceneOverlays() {
  const { setOtaModalOpen } = useStore();

  return (
    <div className="w-full pointer-events-none">
      
      {/* Scene 01 - The Problem */}
      <section id="scene01" className="min-h-[150vh] w-full flex items-center justify-start px-6 sm:px-12 md:px-24">
        <div className="max-w-xl z-10 pointer-events-auto p-6 md:p-8 rounded-3xl skeuo-card border border-white/10">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] mb-4 text-white leading-tight text-balance">
            Digital distractions never pause
          </h2>
          <p className="text-base md:text-lg text-slate-300 leading-relaxed">
            Students face constant notifications and algorithmic feeds that interrupt deep study and fracture attention.
          </p>
        </div>
      </section>

      {/* Scene 02 - FocusDefend Launches */}
      <section id="scene02" className="min-h-[150vh] w-full flex items-center justify-end px-6 sm:px-12 md:px-24">
        <div className="max-w-xl z-10 pointer-events-auto text-right p-6 md:p-8 rounded-3xl skeuo-card border border-white/10">
          <h2 className="text-3xl sm:text-4xl mb-4 font-semibold tracking-[-0.025em] text-white leading-tight text-balance">
            A structured path forward
          </h2>
          <p className="text-base md:text-lg text-slate-300 leading-relaxed">
            FocusDefend replaces daily screen-time arguments with clear rules, positive reinforcement, and structured learning.
          </p>
        </div>
      </section>

      {/* Scene 03 - Parent Dashboard */}
      <section id="scene03" className="min-h-[150vh] w-full flex items-center justify-start px-6 sm:px-12 md:px-24">
        <div className="max-w-xl z-10 pointer-events-auto p-6 md:p-8 rounded-3xl skeuo-card border border-white/10">
          <h2 className="text-3xl sm:text-4xl mb-4 font-semibold tracking-[-0.025em] text-white leading-tight text-balance">
            Set healthy boundaries
          </h2>
          <p className="text-base md:text-lg text-slate-300 leading-relaxed">
            Configure restrictions for distracting apps, set bedtime curfews, and define daily study targets from the Parent Dashboard.
          </p>
        </div>
      </section>

      {/* Scene 04 - Restriction Activates */}
      <section id="scene04" className="min-h-[150vh] w-full flex items-center justify-end px-6 sm:px-12 md:px-24">
        <div className="max-w-xl z-10 pointer-events-auto text-right p-6 md:p-8 rounded-3xl skeuo-card border border-white/10">
          <h2 className="text-3xl sm:text-4xl mb-4 font-semibold tracking-[-0.025em] text-white leading-tight text-balance">
            Intercept distractions on device
          </h2>
          <p className="text-base md:text-lg text-slate-300 leading-relaxed">
            When a restricted app opens, FocusDefend intercepts the launch natively on Android with under 2% daily battery impact.
          </p>
        </div>
      </section>

      {/* Scene 05 - Challenge Overlay */}
      <section id="scene05" className="min-h-[150vh] w-full flex items-center justify-center px-6 sm:px-12 md:px-24 text-center">
        <div className="max-w-2xl z-10 pointer-events-auto p-6 md:p-9 rounded-3xl skeuo-card border border-white/10">
          <h2 className="text-3xl sm:text-4xl mb-4 font-semibold tracking-[-0.025em] text-white leading-tight text-balance">
            Turn friction into learning
          </h2>
          <p className="text-base md:text-lg text-slate-300 max-w-xl mx-auto leading-relaxed">
            Instead of a dead-end block screen, students complete a short curriculum challenge to earn Focus Credits.
          </p>
        </div>
      </section>

      {/* Scene 06 - Reward & AI */}
      <section id="scene06" className="min-h-[150vh] w-full flex items-center justify-start px-6 sm:px-12 md:px-24">
        <div className="max-w-xl z-10 pointer-events-auto p-6 md:p-8 rounded-3xl skeuo-card border border-white/10">
          <h2 className="text-3xl sm:text-4xl mb-4 font-semibold tracking-[-0.025em] text-white leading-tight text-balance">
            Reward genuine effort
          </h2>
          <p className="text-base md:text-lg text-slate-300 leading-relaxed">
            Responses are evaluated immediately. Verified answers award credits toward timed app passes, reinforcing steady study habits.
          </p>
        </div>
      </section>

      {/* Scene 07 - App Unlocks */}
      <section id="scene07" className="min-h-[150vh] w-full flex items-center justify-center px-6 sm:px-12 md:px-24 text-center">
        <div className="max-w-2xl z-10 pointer-events-auto p-6 md:p-9 rounded-3xl skeuo-card border border-white/10">
          <h2 className="text-3xl sm:text-4xl mb-4 font-semibold tracking-[-0.025em] text-white leading-tight text-balance">
            A balanced digital routine
          </h2>
          <p className="text-base md:text-lg text-slate-300 max-w-xl mx-auto leading-relaxed">
            Target apps open for the earned duration. Screen time shifts from passive entitlement to an earned break after focused work.
          </p>
        </div>
      </section>

      {/* Scene 08 - Analytics & Action Console */}
      <section id="scene08" className="min-h-[150vh] w-full flex flex-col items-center justify-center px-6 sm:px-12 md:px-24 text-center">
        <div className="max-w-3xl z-10 pointer-events-auto p-8 sm:p-12 rounded-3xl skeuo-card border border-white/10">
          <h2 className="text-4xl sm:text-5xl mb-6 font-semibold tracking-[-0.03em] text-white leading-[1.08] text-balance">
            Insights that empower families
          </h2>
          <p className="text-base sm:text-lg text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            Review study retention, challenge accuracy, and screen limits with live telemetry directly from your device.
          </p>
          
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="/FocusDefend.apk"
              download="FocusDefend.apk"
              className="skeuo-btn-primary px-7 py-3.5 rounded-xl font-medium text-base text-white inline-flex items-center gap-2.5 cursor-pointer"
            >
              <Download size={18} strokeWidth={1.75} />
              Download FocusDefend APK
            </a>
            <button
              onClick={() => setOtaModalOpen(true)}
              className="skeuo-btn-secondary px-6 py-3.5 rounded-xl font-medium text-sm sm:text-base text-slate-200 inline-flex items-center gap-2.5 cursor-pointer"
            >
              <RefreshCw size={16} strokeWidth={1.75} className="text-emerald-400" />
              OTA update center
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}

