import Link from "next/link";
import { ArrowRight } from "lucide-react";

const industries = [
  { name: "Financial Services", href: "/industries#financial-services" },
  { name: "Healthcare", href: "/industries#healthcare" },
  { name: "Technology", href: "/industries#technology" },
  { name: "Energy & Resources", href: "/industries#energy" },
  { name: "Consumer Goods", href: "/industries#consumer-goods" },
  { name: "Public Sector", href: "/industries#public-sector" },
  { name: "Manufacturing", href: "/industries#manufacturing" },
];

export default function IndustriesSection() {
  return (
    <section className="py-24 lg:py-32 bg-white">
      <div className="max-w-8xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Left */}
          <div>
            <p className="text-xs tracking-widest text-[#b8902f] uppercase font-medium mb-4">Industry Expertise</p>
            <div className="w-10 h-0.5 bg-[#b8902f] mb-5" />
            <h2 className="font-display text-4xl lg:text-5xl font-medium text-[#0d1830] leading-tight mb-6">
              Deep Expertise Across Every Major Sector
            </h2>
            <p className="text-slate-600 text-base lg:text-lg leading-relaxed mb-8">
              Our consultants combine sector-specific knowledge with cross-industry perspective, bringing rigorous analytical frameworks to the distinct challenges each industry presents.
            </p>
            <Link
              href="/industries"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#0d1830] border-b border-[#0d1830] pb-px hover:text-[#b8902f] hover:border-[#b8902f] transition-colors group"
            >
              View All Industries
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Right — clean list, no icons */}
          <div>
            {industries.map(({ name, href }) => (
              <Link
                key={name}
                href={href}
                className="group flex items-center justify-between py-5 border-b border-slate-100 hover:border-slate-300 transition-colors"
              >
                <span className="text-[#0d1830] font-medium text-base group-hover:text-[#b8902f] transition-colors">
                  {name}
                </span>
                <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-[#b8902f] group-hover:translate-x-1 transition-all" />
              </Link>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}