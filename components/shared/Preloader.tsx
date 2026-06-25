"use client";

import { useEffect, useState } from "react";

export default function Preloader() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFading(true), 1800);
    const hideTimer = setTimeout(() => setVisible(false), 2400);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] bg-[#04070f] flex flex-col items-center justify-center transition-opacity duration-600"
      style={{ opacity: fading ? 0 : 1, pointerEvents: fading ? "none" : "all" }}
    >
      {/* Logo mark */}
      <div className="flex items-center gap-3 mb-10">
        <div className="w-10 h-10 bg-[#0d1830] border border-[#b8902f]/40 flex items-center justify-center">
          <span className="font-display font-bold text-[#b8902f] text-lg">S</span>
        </div>
        <div>
          <span className="font-display font-semibold text-white text-xl tracking-tight">Stratovia</span>
          <span className="text-slate-500 text-xs tracking-widest ml-2">CONSULTING</span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="w-48 h-px bg-white/10 relative overflow-hidden">
        <div
          className="absolute top-0 left-0 h-full bg-[#b8902f]"
          style={{ animation: "loadBar 1.6s ease forwards" }}
        />
      </div>

      <style>{`
        @keyframes loadBar {
          from { width: 0%; }
          to   { width: 100%; }
        }
      `}</style>
    </div>
  );
}