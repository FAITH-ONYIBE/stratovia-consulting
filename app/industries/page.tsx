import type { Metadata } from "next";
import { industries } from "@/data/team";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Industries",
  description: "Stratovia Consulting brings deep expertise across financial services, healthcare, technology, energy, consumer goods, public sector, and manufacturing.",
};

const industryImages: Record<string, string> = {
  "financial-services": "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&q=80",
  "healthcare":         "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=400&q=80",
  "technology":         "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&q=80",
  "energy":             "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=400&q=80",
  "consumer-goods":     "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&q=80",
  "public-sector":      "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=400&q=80",
  "manufacturing":      "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=400&q=80",
};

export default function IndustriesPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-40 pb-24 bg-[#04070f]">
        <div className="max-w-8xl mx-auto px-6 lg:px-10">
          <p className="text-xs tracking-widest text-[#b8902f] uppercase font-medium mb-6">Industries</p>
          <h1 className="font-display text-5xl lg:text-7xl font-medium text-white leading-tight max-w-3xl mb-8">
            Sector-Deep Expertise, <em className="not-italic text-[#b8902f]">Cross-Industry</em> Perspective
          </h1>
          <p className="text-slate-400 text-lg lg:text-xl leading-relaxed max-w-2xl">
            Our consultants combine deep sector knowledge with cross-industry experience, bringing proven solutions from adjacent industries where others only see isolated problems.
          </p>
        </div>
      </section>

      {/* Industries */}
      <section className="py-20 bg-white">
        <div className="max-w-8xl mx-auto px-6 lg:px-10 space-y-6">
          {industries.map((industry) => (
            <div
              key={industry.id}
              id={industry.id}
              className="group bg-white border border-slate-200 hover:border-[#0d1830] hover:bg-[#0d1830] transition-colors duration-300 p-10 lg:p-14 shadow-sm"
            >
              <div className="grid lg:grid-cols-3 gap-12">
                {/* Header with image */}
                <div className="lg:col-span-1">
                  <div className="w-full aspect-[16/9] overflow-hidden mb-6">
                    <img
                      src={industryImages[industry.id]}
                      alt={industry.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <h2 className="font-display text-3xl font-medium text-[#0d1830] group-hover:text-white mb-4 transition-colors">
                    {industry.name}
                  </h2>
                  <p className="text-slate-600 group-hover:text-slate-400 text-sm leading-relaxed transition-colors">
                    {industry.overview}
                  </p>
                </div>

                {/* Challenges */}
                <div>
                  <p className="text-xs tracking-widest text-[#b8902f] uppercase font-medium mb-5">Key Challenges</p>
                  <ul className="space-y-2">
                    {industry.challenges.map((c) => (
                      <li key={c} className="flex items-start gap-3 text-sm text-slate-700 group-hover:text-slate-300 transition-colors">
                        <span className="mt-2 w-1 h-1 bg-[#b8902f] rounded-full shrink-0" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Approach */}
                <div>
                  <p className="text-xs tracking-widest text-[#b8902f] uppercase font-medium mb-5">Our Approach</p>
                  <p className="text-sm text-slate-600 group-hover:text-slate-300 leading-relaxed transition-colors mb-6">
                    {industry.approach}
                  </p>
                  <Link
                    href="/case-studies"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#b8902f] group/link"
                  >
                    View Related Work
                    <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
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
            Don&apos;t see your sector? Our capabilities span many more contexts.
          </h2>
          <Link
            href="/contact"
            className="shrink-0 flex items-center gap-2 px-8 py-4 bg-[#b8902f] text-white text-sm font-medium hover:bg-[#9d7a27] transition-colors group"
          >
            Get in Touch
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </>
  );
}