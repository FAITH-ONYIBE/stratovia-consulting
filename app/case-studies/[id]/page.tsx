import type { Metadata } from "next";
import { caseStudies } from "@/data/caseStudies";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, ArrowLeft } from "lucide-react";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return caseStudies.map((cs) => ({ id: cs.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const cs = caseStudies.find((c) => c.id === id);
  if (!cs) return { title: "Not Found" };
  return { title: cs.title, description: cs.challenge.slice(0, 160) };
}

export default async function CaseStudyPage({ params }: Props) {
  const { id } = await params;
  const cs = caseStudies.find((c) => c.id === id);
  if (!cs) notFound();

  const others = caseStudies.filter((c) => c.id !== id).slice(0, 2);

  return (
    <>
      {/* Hero */}
      <section className="pt-40 pb-24 bg-[#04070f]">
        <div className="max-w-4xl mx-auto px-6 lg:px-10">
          <Link href="/case-studies" className="inline-flex items-center gap-2 text-xs text-slate-500 hover:text-[#b8902f] transition-colors mb-10">
            <ArrowLeft className="w-3 h-3" />
            All Case Studies
          </Link>
          <p className="text-xs tracking-widest text-[#b8902f] uppercase font-medium mb-6">{cs.industry}</p>
          <h1 className="font-display text-4xl lg:text-6xl font-medium text-white leading-tight mb-8">
            {cs.title}
          </h1>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-14 pt-10 border-t border-white/10">
            {cs.metrics.map((m) => (
              <div key={m.label}>
                <p className="font-display text-3xl lg:text-4xl font-medium text-[#b8902f]">{m.value}</p>
                <p className="text-slate-500 text-xs mt-2">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-10 space-y-16">
          {[
            { label: "The Challenge", content: cs.challenge },
            { label: "Our Solution", content: cs.solution },
            { label: "Implementation", content: cs.implementation },
            { label: "The Results", content: cs.results },
          ].map(({ label, content }) => (
            <div key={label}>
              <p className="text-xs tracking-widest text-[#b8902f] uppercase font-medium mb-5">{label}</p>
              <div className="w-10 h-0.5 bg-[#b8902f] mb-6" />
              <p className="text-slate-700 text-base lg:text-lg leading-relaxed">{content}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Related */}
      <section className="py-20 bg-[#f7f6f2]">
        <div className="max-w-8xl mx-auto px-6 lg:px-10">
          <h2 className="font-display text-3xl font-medium text-[#0d1830] mb-10">Related Work</h2>
          <div className="grid md:grid-cols-2 gap-0.5">
            {others.map((o) => (
              <Link key={o.id} href={`/case-studies/${o.id}`} className="group bg-white p-8 hover:bg-[#0d1830] transition-colors duration-300">
                <p className="text-xs text-[#b8902f] mb-3">{o.industry}</p>
                <h3 className="font-display text-xl font-medium text-[#0d1830] group-hover:text-white mb-4 transition-colors">{o.title}</h3>
                <div className="flex items-center gap-2 text-sm text-[#b8902f]">
                  Read more <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
