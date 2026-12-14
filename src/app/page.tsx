"use client";

import Navbar from "@/components/dom/Navbar";
import Footer from "@/components/dom/Footer";
import HeroOverlay from "@/components/dom/HeroOverlay";
import SceneOverlays from "@/components/dom/SceneOverlays";
import Pricing from "@/components/dom/Pricing";
import FAQ from "@/components/dom/FAQ";
import OTAUpdateModal from "@/components/dom/OTAUpdateModal";

export default function Home() {
  return (
    <main
      id="main-container"
      className="relative min-h-screen bg-[var(--surface-canvas)] text-[var(--ink-primary)]"
    >
      <OTAUpdateModal />
      <Navbar />

      <HeroOverlay />
      <SceneOverlays />

      <div className="border-t border-[var(--hairline)] bg-[var(--surface-recessed)]/50">
        <Pricing />
        <FAQ />
      </div>

      <Footer />
    </main>
  );
}
