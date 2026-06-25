import type { Metadata } from "next";
import { caseStudies } from "@/data/caseStudies";
import { capabilities as staticCapabilities } from "@/data/team";
import { sanityFetch } from "@/lib/sanity";
import { ALL_CAPABILITIES_QUERY } from "@/lib/queries";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Capabilities",
  description: "Explore Stratovia's consulting capabilities.",
};

export default async function CapabilitiesPage() {
  // Fetch from Sanity, fall back to static data
  let allCapabilities: any[] = [];
  try {
    const sanityData = await sanityFetch<any[]>({
      query: ALL_CAPABILITIES_QUERY,
      tags: ["capabilities"],
    });
    allCapabilities = sanityData?.length ? sanityData : staticCapabilities;
  } catch {
    allCapabilities = staticCapabilities;
  }

  return (
    <>
      {/* Hero */}
      <section className="pt-40 pb-24 bg-[#080e1c]">
        <div className="max-w-8xl mx-auto px-6 lg:px-10">
          <p className="text-xs tracking-widest text-[#b8902f] uppercase font-medium mb-6">Our Capabilities</p>
          <h1 className="font-display text-5xl lg:text-7xl font-medium text-white leading-tight max-w-4xl mb-8">
            What We Do, and <em className="not-italic text-[#b8902f]">How We Do It</em>
          </h1>
          <p className="text-slate-400 text-lg lg:text-xl leading-relaxed max-w-2xl">
            Our capabilities span the full arc of organizational transformation — from shaping strategy to implementing change and building enduring performance.
          </p>
        </div>
      </section>

      {/* Capabilities */}
      {allCapabilities.map((cap, idx) => {
        const related = caseStudies.slice(idx % 2, (idx % 2) + 2);
        return (
          <section
            key={cap._id || cap.id}
            id={cap.id}
            className={`py-24 ${idx % 2 === 0 ? "bg-white" : "bg-[#f7f6f2]"}`}
          >
            <div className="max-w-8xl mx-auto px-6 lg:px-10">
              <div className="grid lg:grid-cols-2 gap-16 items-start">
                {/* Left */}
                <div>
                  <p className="text-xs tracking-widest text-[#b8902f] uppercase font-medium mb-4">{`0${idx + 1}`}</p>
                  <h2 className="font-display text-4xl lg:text-5xl font-medium text-[#0d1830] mb-6 leading-tight">
                    {cap.name}
                  </h2>
                  <p className="text-slate-600 text-base leading-relaxed mb-8">{cap.description}</p>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#0d1830] border-b border-[#0d1830] pb-px hover:text-[#b8902f] hover:border-[#b8902f] transition-colors group"
                  >
                    Discuss This Capability
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>

                {/* Right */}
                <div className="space-y-6">
                  {cap.benefits?.length > 0 && (
                    <div>
                      <p className="text-xs tracking-widest text-[#b8902f] uppercase font-medium mb-5">What We Deliver</p>
                      <ul className="space-y-3">
                        {cap.benefits.map((b: string) => (
                          <li key={b} className="flex items-start gap-3 text-slate-700">
                            <span className="mt-2.5 w-1.5 h-1.5 bg-[#b8902f] rounded-full shrink-0" />
                            <span className="text-sm leading-relaxed">{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  <div className="pt-6 border-t border-slate-200">
                    <p className="text-xs tracking-widest text-[#b8902f] uppercase font-medium mb-5">Related Work</p>
                    <div className="space-y-3">
                      {related.map((cs) => (
                        <Link
                          key={cs.id}
                          href={`/case-studies/${cs.id}`}
                          className="flex items-center justify-between group bg-white p-4 border border-slate-100 hover:border-[#b8902f]/30 hover:bg-slate-50 transition-colors"
                        >
                          <div>
                            <p className="text-xs text-[#b8902f] mb-1">{cs.industry}</p>
                            <p className="text-sm font-medium text-[#0d1830]">{cs.title}</p>
                          </div>
                          <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-[#b8902f] group-hover:translate-x-1 transition-all shrink-0 ml-4" />
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* CTA */}
      <section className="py-20 bg-[#0d1830]">
        <div className="max-w-8xl mx-auto px-6 lg:px-10 flex flex-col lg:flex-row items-center justify-between gap-8">
          <h2 className="font-display text-3xl lg:text-4xl font-medium text-white max-w-xl">
            Ready to explore how our capabilities apply to your challenge?
          </h2>
          <Link
            href="/contact"
            className="shrink-0 flex items-center gap-2 px-8 py-4 bg-[#b8902f] text-white text-sm font-medium hover:bg-[#9d7a27] transition-colors group"
          >
            Start a Conversation
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </>
  );
}