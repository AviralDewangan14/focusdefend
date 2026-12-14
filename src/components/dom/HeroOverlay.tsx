import { Download } from "lucide-react";

export default function HeroOverlay() {
  return (
    <section id="hero" className="min-h-[100dvh] w-full flex items-center justify-start px-6 sm:px-12 md:px-20 pointer-events-none relative pt-24 pb-12">
      <div className="z-10 max-w-2xl pointer-events-auto p-8 sm:p-10 rounded-3xl skeuo-card border border-white/10">
        <h1 className="text-4xl sm:text-6xl font-semibold tracking-[-0.03em] mb-5 text-white leading-[1.08] text-balance">
          Where learning<br />unlocks freedom
        </h1>

        <p className="text-base sm:text-lg text-slate-300 mb-8 max-w-lg leading-relaxed">
          An Android parental control platform where students earn access to restricted apps by completing curriculum challenges.
        </p>
        
        <div className="flex flex-wrap items-center gap-3.5 sm:gap-4">
          <a 
            href="/FocusDefend.apk" 
            download="FocusDefend.apk" 
            className="skeuo-btn-primary px-6 sm:px-7 py-3.5 rounded-xl font-medium text-sm sm:text-base text-white inline-flex items-center gap-2.5 cursor-pointer"
          >
            <Download size={18} strokeWidth={1.75} />
            Download for Android
          </a>
          <a 
            href="#how-it-works" 
            className="skeuo-btn-secondary px-6 py-3.5 rounded-xl font-medium text-sm sm:text-base text-slate-200 inline-flex items-center gap-2 cursor-pointer"
          >
            Explore system
          </a>
        </div>
      </div>
    </section>
  );
}


