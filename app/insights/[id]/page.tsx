import type { Metadata } from "next";
import { insights } from "@/data/insights";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return insights.map((i) => ({ id: i.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const insight = insights.find((i) => i.id === id);
  if (!insight) return { title: "Not Found" };
  return { title: insight.title, description: insight.summary };
}

export default async function InsightPage({ params }: Props) {
  const { id } = await params;
  const insight = insights.find((i) => i.id === id);
  if (!insight) notFound();

  const related = insights.filter((i) => i.id !== id).slice(0, 3);

  return (
    <>
      <section className="pt-40 pb-20 bg-[#04070f]">
        <div className="max-w-4xl mx-auto px-6 lg:px-10">
          <Link href="/insights" className="inline-flex items-center gap-2 text-xs text-slate-500 hover:text-[#b8902f] transition-colors mb-10">
            <ArrowLeft className="w-3 h-3" />
            All Insights
          </Link>
          <div className="flex items-center gap-3 mb-6">
            <span className="text-xs font-medium text-[#b8902f] tracking-wide">{insight.category}</span>
            <span className="text-slate-700">·</span>
            <span className="text-xs text-slate-400">{insight.date}</span>
            <span className="text-slate-700">·</span>
            <span className="text-xs text-slate-400">{insight.readTime}</span>
          </div>
          <h1 className="font-display text-4xl lg:text-6xl font-medium text-white leading-tight mb-8">
            {insight.title}
          </h1>
          <p className="text-slate-400 text-lg lg:text-xl leading-relaxed">{insight.summary}</p>
        </div>
      </section>

      {/* Article body */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-10 prose prose-lg max-w-none">
          <p className="text-slate-700 leading-relaxed text-lg">
            The following analysis draws on Stratovia Consulting's research across client engagements, proprietary data, and interviews with senior executives. The insights represent our current thinking and are intended to provoke strategic reflection rather than offer prescriptive recommendations.
          </p>
          <h2 className="font-display text-3xl font-medium text-[#0d1830] mt-12 mb-4">Executive Summary</h2>
          <p className="text-slate-700 leading-relaxed">{insight.summary}</p>
          <h2 className="font-display text-3xl font-medium text-[#0d1830] mt-12 mb-4">Key Themes</h2>
          <p className="text-slate-700 leading-relaxed">
            Organizations navigating this landscape face compounding complexity: pressure from investors and regulators, talent constraints, legacy system inertia, and the sheer pace of technology change. Our research consistently finds that success depends less on any single initiative and more on the organizational conditions that allow for rapid, disciplined iteration.
          </p>
          <h2 className="font-display text-3xl font-medium text-[#0d1830] mt-12 mb-4">Implications for Leaders</h2>
          <p className="text-slate-700 leading-relaxed">
            Senior executives who engage deeply with these themes tend to ask better questions, allocate capital more deliberately, and build teams capable of adapting to circumstances the organization cannot yet anticipate. The goal of this analysis is to support that kind of leadership, not replace it.
          </p>
        </div>
      </section>

      {/* Related */}
      <section className="py-20 bg-[#f7f6f2]">
        <div className="max-w-8xl mx-auto px-6 lg:px-10">
          <h2 className="font-display text-3xl font-medium text-[#0d1830] mb-10">Related Insights</h2>
          <div className="grid md:grid-cols-3 gap-0.5">
            {related.map((r) => (
              <Link key={r.id} href={`/insights/${r.id}`} className="group bg-white p-7 hover:bg-[#0d1830] transition-colors duration-300 flex flex-col">
                <p className="text-xs text-[#b8902f] mb-3">{r.category}</p>
                <h3 className="font-display text-xl font-medium text-[#0d1830] group-hover:text-white mb-4 transition-colors flex-1">{r.title}</h3>
                <div className="flex items-center gap-2 text-xs text-slate-400 pt-4 border-t border-slate-100 group-hover:border-white/10">
                  <span>{r.date}</span>
                  <span>·</span>
                  <span>{r.readTime}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
