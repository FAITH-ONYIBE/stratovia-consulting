import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { leaders } from "@/data/team";

export default function LeadershipPreview() {
  return (
    <section className="py-24 lg:py-32 bg-[#f7f6f2]">
      <div className="max-w-8xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div>
            <p className="text-xs tracking-widest text-[#b8902f] uppercase font-medium mb-4">Our Team</p>
            <div className="w-10 h-0.5 bg-[#b8902f] mb-5" />
            <h2 className="font-display text-4xl lg:text-5xl font-medium text-[#0d1830] leading-tight max-w-xl">
              Leadership With Global Perspective
            </h2>
          </div>
          <Link
            href="/about#leadership"
            className="flex items-center gap-2 text-sm font-medium text-[#0d1830] hover:text-[#b8902f] transition-colors group"
          >
            Meet the Team
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {leaders.map((leader, idx) => {
            const photos = [
              "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80",
              "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&q=80",
              "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&q=80",
              "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80",
              "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&q=80",
            ];
            return (
              <div key={leader.id} className="group">
                <div className="aspect-[4/5] mb-5 relative overflow-hidden">
                  <img
                    src={photos[idx]}
                    alt={leader.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d1830]/60 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <p className="text-xs text-[#b8902f] tracking-widest uppercase">{leader.title}</p>
                  </div>
                </div>
                <h3 className="font-display text-lg font-medium text-[#0d1830] mb-1">{leader.name}</h3>
                <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">{leader.expertise[0]} · {leader.expertise[1]}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}