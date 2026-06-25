import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { sanityFetch } from "@/lib/sanity";
import { ALL_INSIGHTS_QUERY } from "@/lib/queries";
import { insights as staticInsights } from "@/data/insights";

export const metadata: Metadata = {
  title: "Insights",
  description: "Stratovia latest research, reports, and thought leadership.",
};

const fallbackImages = [
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
  "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=600&q=80",
  "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&q=80",
  "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=80",
  "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=600&q=80",
  "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&q=80",
  "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=600&q=80",
  "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&q=80",
  "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80",
  "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80",
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80",
];

function InsightCard({ insight, image, size = "normal" }: { insight: any; image: string; size?: "normal" | "large" }) {
  return (
    <Link href={`/insights/${insight.id}`} className="group flex flex-col">
      <div className={`overflow-hidden w-full mb-4 ${size === "large" ? "aspect-[16/9]" : "aspect-[4/3]"}`}>
        <img src={image} alt={insight.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
      </div>
      <p className="text-xs font-semibold text-[#b8902f] mb-2">{insight.category}</p>
      <h3 className={`font-display font-medium text-[#0d1830] group-hover:text-[#b8902f] transition-colors leading-snug mb-2 ${size === "large" ? "text-2xl" : "text-lg"}`}>
        {insight.title}
      </h3>
      <p className="text-slate-500 text-sm leading-relaxed line-clamp-2 flex-1">{insight.summary}</p>
      <div className="flex items-center gap-2 mt-4 pt-4 border-t border-slate-100 text-xs text-slate-400">
        <span>{insight.date}</span>
        {insight.readTime && <><span>·</span><span>{insight.readTime}</span></>}
      </div>
    </Link>
  );
}

export default async function InsightsPage() {
  let allInsights: any[] = [];
  try {
    const sanityData = await sanityFetch<any[]>({ query: ALL_INSIGHTS_QUERY, tags: ["insights"] });
    allInsights = sanityData?.length ? sanityData : staticInsights;
  } catch {
    allInsights = staticInsights;
  }

  const row1 = allInsights.slice(0, 4);
  const row2 = allInsights.slice(4, 6);
  const row3 = allInsights.slice(6, 9);
  const row4 = allInsights.slice(9, 12);

  return (
    <>
      <section className="pt-40 pb-16 bg-[#04070f]">
        <div className="max-w-8xl mx-auto px-6 lg:px-10">
          <p className="text-xs tracking-widest text-[#b8902f] uppercase font-medium mb-6">Stratovia Insights</p>
          <h1 className="font-display text-5xl lg:text-6xl font-medium text-white leading-tight max-w-3xl mb-6">
            Research, Perspectives, and Ideas That Matter
          </h1>
          <p className="text-slate-400 text-lg max-w-xl">Original research and hard-won perspectives on the questions defining business and government today.</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-8xl mx-auto px-6 lg:px-10 space-y-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {row1.map((i, idx) => <InsightCard key={i._id || i.id} insight={i} image={i.image || fallbackImages[idx]} />)}
          </div>
          {row2.length > 0 && <><div className="border-t border-slate-100" /><div className="grid grid-cols-1 lg:grid-cols-2 gap-8">{row2.map((i, idx) => <InsightCard key={i._id || i.id} insight={i} image={i.image || fallbackImages[4+idx]} size="large" />)}</div></>}
          {row3.length > 0 && <><div className="border-t border-slate-100" /><div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">{row3.map((i, idx) => <InsightCard key={i._id || i.id} insight={i} image={i.image || fallbackImages[6+idx]} />)}</div></>}
          {row4.length > 0 && <><div className="border-t border-slate-100" /><div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">{row4.map((i, idx) => <InsightCard key={i._id || i.id} insight={i} image={i.image || fallbackImages[9+idx]} />)}</div></>}
        </div>
      </section>

      <section className="py-20 bg-[#0d1830]">
        <div className="max-w-8xl mx-auto px-6 lg:px-10 flex flex-col lg:flex-row items-center justify-between gap-8">
          <h2 className="font-display text-3xl lg:text-4xl font-medium text-white max-w-xl">Want these insights delivered to your inbox?</h2>
          <Link href="/contact" className="shrink-0 flex items-center gap-2 px-8 py-4 bg-[#b8902f] text-white text-sm font-medium hover:bg-[#9d7a27] transition-colors group">
            Subscribe to Insights <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </>
  );
}