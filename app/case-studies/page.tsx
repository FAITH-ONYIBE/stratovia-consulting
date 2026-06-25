import type { Metadata } from "next";
import { caseStudies } from "@/data/caseStudies";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Case Studies",
  description: "Explore how Stratovia Consulting has helped enterprises, governments, and healthcare systems achieve transformational results.",
};

export default function CaseStudiesPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-40 pb-24 bg-[#04070f]">
        <div className="max-w-8xl mx-auto px-6 lg:px-10">
          <p className="text-xs tracking-widest text-[#b8902f] uppercase font-medium mb-6">Client Impact</p>
          <h1 className="font-display text-5xl lg:text-7xl font-medium text-white leading-tight max-w-4xl mb-8">
            Where Strategy Meets <em className="not-italic text-[#b8902f]">Measurable</em> Results
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl">
            Our work is only as good as what it delivers. These engagements represent the lasting impact we are most proud of.
          </p>
        </div>
      </section>

      {/* Case studies */}
      <section className="py-20 bg-[#f7f6f2]">
        <div className="max-w-8xl mx-auto px-6 lg:px-10 space-y-8">
          {caseStudies.map((cs) => (
            <div
              key={cs.id}
              className="bg-white border border-slate-200 hover:border-slate-300 hover:shadow-md transition-all duration-300"
            >
              <div className="grid lg:grid-cols-3 gap-0 divide-y lg:divide-y-0 lg:divide-x divide-slate-100">

                {/* Left: Title */}
                <div className="p-8 lg:p-10 flex flex-col justify-between">
                  <div>
                    <p className="text-xs tracking-widest text-[#b8902f] uppercase font-medium mb-4">{cs.industry}</p>
                    <h2 className="font-display text-2xl font-medium text-[#0d1830] leading-snug mb-6">
                      {cs.title}
                    </h2>
                  </div>
                  <Link
                    href={`/case-studies/${cs.id}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#b8902f] hover:gap-3 transition-all group"
                  >
                    Read Case Study
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>

                {/* Middle: Challenge */}
                <div className="p-8 lg:p-10">
                  <p className="text-xs tracking-widest text-slate-400 uppercase font-medium mb-4">The Challenge</p>
                  <p className="text-sm text-slate-600 leading-relaxed line-clamp-5">{cs.challenge}</p>
                </div>

                {/* Right: Metrics */}
                <div className="p-8 lg:p-10">
                  <p className="text-xs tracking-widest text-slate-400 uppercase font-medium mb-5">Key Results</p>
                  <div className="grid grid-cols-2 gap-x-6 gap-y-5">
                    {cs.metrics.map((m) => (
                      <div key={m.label}>
                        <p className="font-display text-2xl lg:text-3xl font-semibold text-[#b8902f] leading-none mb-1">
                          {m.value}
                        </p>
                        <p className="text-xs text-slate-400">{m.label}</p>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#0d1830]">
        <div className="max-w-8xl mx-auto px-6 lg:px-10 flex flex-col lg:flex-row items-center justify-between gap-8">
          <h2 className="font-display text-3xl lg:text-4xl font-medium text-white max-w-xl">
            Ready to discuss the challenges you're facing?
          </h2>
          <Link
            href="/contact"
            className="shrink-0 flex items-center gap-2 px-8 py-4 bg-[#b8902f] text-white text-sm font-medium hover:bg-[#9d7a27] transition-colors group"
          >
            Speak With a Partner
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </>
  );
}