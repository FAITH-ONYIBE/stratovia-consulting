import Link from "next/link";
import { ArrowRight } from "lucide-react";

const caps = [
  {
    name: "Strategy & Growth",
    desc: "Defining direction, allocating capital, and building competitive positions that create lasting value.",
    href: "/capabilities#strategy-growth",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
  },
  {
    name: "Digital Transformation",
    desc: "Moving beyond technology change to become genuinely digital enterprises that serve customers better.",
    href: "/capabilities#digital-transformation",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
  },
  {
    name: "AI & Advanced Analytics",
    desc: "Deploying AI at enterprise scale — from strategy through implementation — that creates measurable business value.",
    href: "/capabilities#ai-analytics",
    image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80",
  },
  {
    name: "Operations Excellence",
    desc: "Designing and implementing operational transformations that deliver sustainable efficiency and resilience.",
    href: "/capabilities#operations",
    image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=800&q=80",
  },
  {
    name: "Organization & Leadership",
    desc: "Building the structures, cultures, and leadership capabilities that enable strategy execution.",
    href: "/capabilities#organization-leadership",
    image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&q=80",
  },
  {
    name: "Sustainability & ESG",
    desc: "Embedding sustainability into strategy and operations to meet investor expectations while creating business value.",
    href: "/capabilities#sustainability-esg",
    image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&q=80",
  },
];

export default function CapabilitiesSection() {
  return (
    <section className="py-24 lg:py-32 bg-[#080e1c]">
      <div className="max-w-8xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div>
            <p className="text-xs tracking-widest text-[#b8902f] uppercase font-medium mb-4">What We Do</p>
            <div className="w-10 h-0.5 bg-[#b8902f] mb-5" />
            <h2 className="font-display text-4xl lg:text-5xl font-medium text-white leading-tight max-w-lg">
              Let&apos;s turn your biggest opportunities into your next big moves.
            </h2>
          </div>
          <Link
            href="/capabilities"
            className="flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-[#b8902f] transition-colors group shrink-0"
          >
            All Capabilities
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {caps.map(({ name, desc, href, image }) => (
            <Link
              key={name}
              href={href}
              className="group flex flex-col bg-transparent"
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-[16/9] mb-5">
                <img
                  src={image}
                  alt={name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-[#080e1c]/20 group-hover:bg-[#080e1c]/10 transition-colors duration-300" />
              </div>

              {/* Text */}
              <h3 className="flex items-center gap-2 text-white font-semibold text-lg mb-2 group-hover:text-[#b8902f] transition-colors">
                {name}
                <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}