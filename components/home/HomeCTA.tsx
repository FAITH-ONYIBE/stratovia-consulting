import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function HomeCTA() {
  return (
    <section className="py-24 lg:py-36 bg-[#0d1830] relative overflow-hidden">
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(to right, #b8902f 1px, transparent 1px), linear-gradient(to bottom, #b8902f 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />
      <div className="relative max-w-8xl mx-auto px-6 lg:px-10 text-center">
        <p className="text-xs tracking-widest text-[#b8902f] uppercase font-medium mb-6">Ready to Begin</p>
        <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-medium text-white leading-tight max-w-3xl mx-auto mb-8">
          Let's Build Something That Lasts
        </h2>
        <p className="text-slate-400 text-lg max-w-xl mx-auto mb-12 leading-relaxed">
          Our senior partners are available to discuss your most important strategic and operational challenges. Every engagement begins with a confidential conversation.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#b8902f] text-white text-sm font-medium hover:bg-[#9d7a27] transition-colors group"
          >
            Speak With a Senior Partner
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/insights"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/20 text-white text-sm font-medium hover:border-white/50 hover:bg-white/5 transition-colors"
          >
            Explore Our Thinking
          </Link>
        </div>
      </div>
    </section>
  );
}
