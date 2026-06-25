"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";

const slides = [
  {
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=90",
    eyebrow: "Strategy & Growth",
    headline: "What's your next brilliant move?",
    cta: { label: "Explore our thinking", href: "/insights" },
  },
  {
    image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=1920&q=90",
    eyebrow: "AI & Advanced Analytics",
    headline: "Turn data into your most powerful advantage.",
    cta: { label: "Explore AI & Analytics", href: "/capabilities#ai-analytics" },
  },
  {
    image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=1920&q=90",
    eyebrow: "Operations Excellence",
    headline: "Operational performance that outlasts any cycle.",
    cta: { label: "Explore Operations", href: "/capabilities#operations" },
  },
  {
    image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1920&q=90",
    eyebrow: "Sustainability & ESG",
    headline: "Make sustainability your greatest strategic asset.",
    cta: { label: "Explore ESG", href: "/capabilities#sustainability-esg" },
  },
];

const INTERVAL = 6000;

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [animKey, setAnimKey] = useState(0);

  const goTo = (idx: number) => {
    if (idx === current) return;
    setCurrent(idx);
    setAnimKey((k) => k + 1);
  };

  useEffect(() => {
    const t = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length);
      setAnimKey((k) => k + 1);
    }, INTERVAL);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative w-full h-screen min-h-[580px] max-h-[960px] overflow-hidden bg-[#04070f]">

      {/* Slides */}
      {slides.map((slide, idx) => (
        <div
          key={idx}
          className="absolute inset-0 transition-opacity duration-1000"
          style={{ opacity: idx === current ? 1 : 0, zIndex: idx === current ? 1 : 0 }}
        >
          {/* Image with zoom-out Ken Burns */}
          <div
            key={`img-${animKey}-${idx}`}
            className="absolute inset-0 w-full h-full"
            style={idx === current ? { animation: "zoomOut 7s ease forwards" } : {}}
          >
            <img
              src={slide.image}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>

          {/* Overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#04070f]/80 via-[#04070f]/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#04070f]/70 via-transparent to-[#04070f]/20" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col max-w-8xl mx-auto px-6 lg:px-12 pt-36 pb-0">

        {/* Text */}
        <div className="flex-1 flex items-center">
          <div className="max-w-3xl">
            <p
              key={`eyebrow-${animKey}`}
              className="text-xs tracking-[0.25em] text-[#b8902f] uppercase font-medium mb-6"
              style={{ animation: "fadeUp 0.8s ease forwards" }}
            >
              {slides[current].eyebrow}
            </p>
            <h1
              key={`h1-${animKey}`}
              className="font-display text-5xl md:text-6xl lg:text-[5.5rem] font-semibold text-white leading-[1.02] mb-10 tracking-tight"
              style={{ animation: "fadeUp 0.8s ease 0.1s both" }}
            >
              {slides[current].headline}
            </h1>
            <Link
              key={`cta-${animKey}`}
              href={slides[current].cta.href}
              className="inline-flex items-center gap-3 text-white text-sm font-medium tracking-widest uppercase hover:text-[#b8902f] transition-colors group"
              style={{ animation: "fadeUp 0.8s ease 0.2s both" }}
            >
              {slides[current].cta.label}
              <span className="flex items-center">
                <span className="w-10 h-px bg-current transition-all group-hover:w-14" />
                <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          </div>
        </div>

        {/* Bottom nav tabs — like Bain */}
        <div className="border-t border-white/15 grid grid-cols-2 lg:grid-cols-4">
          {slides.map((slide, idx) => (
            <button
              key={idx}
              onClick={() => goTo(idx)}
              className={`group relative text-left px-0 lg:px-6 py-5 transition-colors ${
                idx === current ? "text-white" : "text-slate-500 hover:text-slate-300"
              }`}
            >
              {/* Active indicator line */}
              <div
                className="absolute top-0 left-0 right-0 h-0.5 transition-all duration-300"
                style={{
                  background: idx === current ? "#b8902f" : "transparent",
                  ...(idx === current ? { animation: `progressBar ${INTERVAL}ms linear forwards` } : {}),
                }}
              />
              <span className="text-xs lg:text-sm font-medium tracking-wide line-clamp-1">
                {slide.eyebrow}
              </span>
            </button>
          ))}
        </div>

      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-20 right-8 z-10 flex flex-col items-center gap-2 text-white/30">
        <span className="text-[10px] tracking-widest uppercase rotate-90 mb-2">Scroll</span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </div>

      <style>{`
        @keyframes zoomOut {
          from { transform: scale(1.08); }
          to   { transform: scale(1); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes progressBar {
          from { width: 0%; }
          to   { width: 100%; }
        }
      `}</style>
    </section>
  );
}