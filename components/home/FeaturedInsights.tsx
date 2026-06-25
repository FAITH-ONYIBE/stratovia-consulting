import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { insights } from "@/data/insights";

const images = [
  "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=80",
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
  "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&q=80",
];

export default function FeaturedInsights() {
  const featured = insights.filter((i) => i.featured).slice(0, 3);

  return (
    <section className="py-24 lg:py-32 bg-[#f7f6f2]">
      <div className="max-w-8xl mx-auto px-6 lg:px-10">

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div>
            <p className="text-xs tracking-widest text-[#b8902f] uppercase font-medium mb-4">Thought Leadership</p>
            <div className="w-10 h-0.5 bg-[#b8902f] mb-5" />
            <h2 className="font-display text-4xl lg:text-5xl font-medium text-[#0d1830] leading-tight max-w-xl">
              Latest Insights
            </h2>
          </div>
          <Link
            href="/insights"
            className="flex items-center gap-2 text-sm font-medium text-[#0d1830] hover:text-[#b8902f] transition-colors group"
          >
            All Insights
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {featured.map((insight, idx) => (
            <Link
              key={insight.id}
              href={`/insights/${insight.id}`}
              className="group bg-white border border-slate-100 hover:shadow-lg transition-all duration-300 flex flex-col"
            >
              {/* Image */}
              <div className="aspect-[16/9] overflow-hidden">
                <img
                  src={images[idx]}
                  alt={insight.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              {/* Content */}
              <div className="p-7 flex flex-col flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs font-medium text-[#b8902f]">{insight.category}</span>
                  <span className="text-xs text-slate-300">·</span>
                  <span className="text-xs text-slate-400">{insight.date}</span>
                </div>
                <h3 className="font-display text-xl font-medium text-[#0d1830] group-hover:text-[#b8902f] leading-snug mb-3 transition-colors">
                  {insight.title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed flex-1 line-clamp-3">
                  {insight.summary}
                </p>
                <div className="mt-6 flex items-center gap-2 text-sm font-medium text-[#b8902f]">
                  Read more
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
