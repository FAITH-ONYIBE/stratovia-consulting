import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { caseStudies } from "@/data/caseStudies";

const caseImages = [
  "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=500&q=80",
  "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=500&q=80",
  "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=500&q=80",
];

export default function ClientImpact() {
  const featured = caseStudies.slice(0, 3);

  return (
    <section className="py-24 lg:py-32 bg-white">
      <div className="max-w-8xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div>
            <p className="text-xs tracking-widest text-[#b8902f] uppercase font-medium mb-4">Client Impact</p>
            <div className="w-10 h-0.5 bg-[#b8902f] mb-5" />
            <h2 className="font-display text-4xl lg:text-5xl font-medium text-[#0d1830] leading-tight max-w-xl">
              Transformations That Define Outcomes
            </h2>
          </div>
          <Link
            href="/case-studies"
            className="flex items-center gap-2 text-sm font-medium text-[#0d1830] hover:text-[#b8902f] transition-colors group shrink-0"
          >
            All Case Studies
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Cards */}
        <div className="grid lg:grid-cols-3 gap-6">
          {featured.map((cs, idx) => (
            <Link
              key={cs.id}
              href={`/case-studies/${cs.id}`}
              className="group flex flex-col bg-[#f7f6f2] hover:bg-[#0d1830] transition-colors duration-300 overflow-hidden"
            >
              {/* Image */}
              <div className="aspect-[16/9] overflow-hidden">
                <img
                  src={caseImages[idx]}
                  alt={cs.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 brightness-90"
                />
              </div>

              {/* Body */}
              <div className="p-8 flex flex-col flex-1">
                <p className="text-xs tracking-widest text-[#b8902f] uppercase font-medium mb-3">
                  {cs.industry}
                </p>
                <h3 className="font-display text-xl font-medium text-[#0d1830] group-hover:text-white leading-snug mb-3 transition-colors duration-300">
                  {cs.title}
                </h3>
                <p className="text-sm text-slate-500 group-hover:text-slate-400 leading-relaxed line-clamp-2 transition-colors duration-300 flex-1">
                  {cs.challenge}
                </p>

                {/* Metrics */}
                <div className="mt-6 pt-5 border-t border-slate-200 group-hover:border-white/10 grid grid-cols-2 gap-4 transition-colors duration-300">
                  {cs.metrics.slice(0, 2).map((m) => (
                    <div key={m.label}>
                      <p className="font-display text-2xl font-semibold text-[#b8902f]">{m.value}</p>
                      <p className="text-xs text-slate-400 group-hover:text-slate-500 mt-0.5 transition-colors">{m.label}</p>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <div className="mt-5 flex items-center gap-2 text-sm font-medium text-[#b8902f]">
                  Read case study
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}