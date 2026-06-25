import type { Metadata } from "next";
import { leaders } from "@/data/team";
import Link from "next/link";
import { ArrowRight, Globe, Award, Users, Lightbulb } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about Stratovia Consulting — our story, mission, values, and the global team that delivers lasting impact.",
};

const values = [
  { name: "Client First", icon: Users, desc: "Every decision begins and ends with what is best for our clients and the people they serve. We measure our success by our clients' outcomes, not our deliverables." },
  { name: "Intellectual Rigor", icon: Lightbulb, desc: "We bring deep analytical discipline to every engagement. Our recommendations are grounded in evidence, stress-tested against alternatives, and designed to hold up under scrutiny." },
  { name: "Global Perspective", icon: Globe, desc: "Our teams draw on experience across industries, geographies, and organizational contexts, combining diverse viewpoints to develop solutions that are both globally informed and locally relevant." },
  { name: "Enduring Integrity", icon: Award, desc: "We tell our clients what they need to hear, not what they want to hear. Trust is the foundation of every engagement, and we protect it absolutely." },
];

const officeLocations = [
  "New York", "London", "Singapore", "Dubai",
  "Paris", "São Paulo", "Tokyo", "Sydney",
  "Toronto", "Mumbai", "Frankfurt", "Nairobi",
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-40 pb-24 bg-[#04070f]">
        <div className="max-w-8xl mx-auto px-6 lg:px-10">
          <p className="text-xs tracking-widest text-[#b8902f] uppercase font-medium mb-6">About Stratovia</p>
          <h1 className="font-display text-5xl lg:text-7xl font-medium text-white leading-tight max-w-3xl mb-8">
            A Firm Built on <em className="not-italic text-[#b8902f]">Trust</em>, Rigor, and Lasting Results
          </h1>
          <p className="text-slate-400 text-lg lg:text-xl leading-relaxed max-w-2xl">
            Stratovia Consulting was founded on a simple belief: that clients deserve advisors who combine intellectual honesty with genuine commitment to implementation.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 bg-white">
        <div className="max-w-8xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-20">
          <div>
            <p className="text-xs tracking-widest text-[#b8902f] uppercase font-medium mb-4">Our Story</p>
            <div className="w-10 h-0.5 bg-[#b8902f] mb-6" />
            <h2 className="font-display text-4xl font-medium text-[#0d1830] mb-6">Founded in 2003. Built for the Long Term.</h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              Stratovia Consulting was established in New York in 2003 by a group of senior advisors who believed the consulting industry could do better — more deeply engaged, more intellectually honest, and more genuinely committed to the client's success beyond the life of any single engagement.
            </p>
            <p className="text-slate-600 leading-relaxed mb-4">
              Over two decades, we have grown from a boutique strategy advisory into a global firm with more than 1,200 professionals across 28 offices. Throughout that growth, we have held to the founding principles: small, senior-led teams; rigorous analysis; and a relentless focus on measurable client outcomes.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Today Stratovia operates across every major region and advises some of the world's most complex organizations — from multinational corporations and sovereign governments to high-growth companies and mission-driven nonprofits.
            </p>
          </div>

          {/* Mission & Vision */}
          <div className="space-y-8">
            <div className="bg-[#f7f6f2] p-8">
              <p className="text-xs tracking-widest text-[#b8902f] uppercase font-medium mb-4">Our Mission</p>
              <p className="font-display text-2xl font-medium text-[#0d1830] leading-relaxed">
                "To help organizations solve their most consequential challenges and build the capabilities to sustain their advantage long after we leave."
              </p>
            </div>
            <div className="bg-[#0d1830] p-8">
              <p className="text-xs tracking-widest text-[#b8902f] uppercase font-medium mb-4">Our Vision</p>
              <p className="font-display text-2xl font-medium text-white leading-relaxed">
                "To be the most trusted consulting firm for organizations that refuse to settle for incremental change."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-[#f7f6f2]">
        <div className="max-w-8xl mx-auto px-6 lg:px-10">
          <p className="text-xs tracking-widest text-[#b8902f] uppercase font-medium mb-4">What We Stand For</p>
          <div className="w-10 h-0.5 bg-[#b8902f] mb-6" />
          <h2 className="font-display text-4xl lg:text-5xl font-medium text-[#0d1830] mb-14 max-w-2xl">
            Core Values That Guide Every Engagement
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {values.map(({ name, icon: Icon, desc }) => (
              <div key={name} className="bg-white p-8 border border-slate-100">
                <Icon className="w-6 h-6 text-[#b8902f] mb-5" />
                <h3 className="font-display text-xl font-medium text-[#0d1830] mb-3">{name}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Reach */}
      <section className="py-24 bg-[#0d1830]">
        <div className="max-w-8xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xs tracking-widest text-[#b8902f] uppercase font-medium mb-4">Global Reach</p>
              <div className="w-10 h-0.5 bg-[#b8902f] mb-6" />
              <h2 className="font-display text-4xl lg:text-5xl font-medium text-white mb-6">
                Present Wherever Our Clients Operate
              </h2>
              <p className="text-slate-400 leading-relaxed mb-8">
                With 28 offices across six continents, Stratovia consultants bring local market knowledge and global perspective to every engagement. Our multinational team of more than 1,200 professionals speaks 40+ languages and has direct experience in over 40 countries.
              </p>
              <div className="grid grid-cols-3 gap-6">
                {[
                  { value: "28", label: "Global Offices" },
                  { value: "1,200+", label: "Professionals" },
                  { value: "40+", label: "Countries" },
                ].map((s) => (
                  <div key={s.label}>
                    <p className="font-display text-3xl font-medium text-[#b8902f]">{s.value}</p>
                    <p className="text-slate-500 text-xs mt-1">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {officeLocations.map((city) => (
                <div key={city} className="bg-white/5 px-4 py-3 text-sm text-slate-300 font-medium">
                  {city}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section id="leadership" className="py-24 bg-white">
        <div className="max-w-8xl mx-auto px-6 lg:px-10">
          <p className="text-xs tracking-widest text-[#b8902f] uppercase font-medium mb-4">Our People</p>
          <div className="w-10 h-0.5 bg-[#b8902f] mb-6" />
          <h2 className="font-display text-4xl lg:text-5xl font-medium text-[#0d1830] mb-14">
            Executive Leadership
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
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
                  <div className="aspect-[4/3] mb-6 relative overflow-hidden">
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
                  <h3 className="font-display text-2xl font-medium text-[#0d1830] mb-2">{leader.name}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-4">{leader.bio}</p>
                  <div className="flex flex-wrap gap-2">
                    {leader.expertise.slice(0, 3).map((e) => (
                      <span key={e} className="text-xs bg-slate-50 border border-slate-100 px-3 py-1 text-slate-600">
                        {e}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Stratovia */}
      <section className="py-24 bg-[#f7f6f2]">
        <div className="max-w-8xl mx-auto px-6 lg:px-10">
          <p className="text-xs tracking-widest text-[#b8902f] uppercase font-medium mb-4">Why Stratovia</p>
          <div className="w-10 h-0.5 bg-[#b8902f] mb-6" />
          <h2 className="font-display text-4xl lg:text-5xl font-medium text-[#0d1830] mb-14 max-w-2xl">
            Why the World's Most Ambitious Organizations Choose Stratovia
          </h2>
          <div className="grid md:grid-cols-3 gap-0">
            {[
              { num: "01", title: "Senior-Led Delivery", desc: "Our senior partners are actively engaged throughout every engagement — not just in pitches. The people who sell the work do the work." },
              { num: "02", title: "Measurable Outcomes", desc: "We anchor every engagement to specific, measurable business outcomes and hold ourselves accountable for delivering them." },
              { num: "03", title: "Capability Transfer", desc: "We build our clients' internal capabilities alongside delivering results, ensuring that the value created outlasts our involvement." },
            ].map(({ num, title, desc }) => (
              <div key={num} className="bg-white p-10 border-r border-slate-100 last:border-0">
                <p className="font-display text-5xl font-light text-slate-100 mb-6">{num}</p>
                <h3 className="font-display text-xl font-medium text-[#0d1830] mb-3">{title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#0d1830]">
        <div className="max-w-8xl mx-auto px-6 lg:px-10 flex flex-col lg:flex-row items-center justify-between gap-8">
          <h2 className="font-display text-3xl lg:text-4xl font-medium text-white max-w-xl">
            Ready to discuss what Stratovia can do for your organization?
          </h2>
          <Link
            href="/contact"
            className="shrink-0 flex items-center gap-2 px-8 py-4 bg-[#b8902f] text-white text-sm font-medium hover:bg-[#9d7a27] transition-colors group"
          >
            Speak With Us
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </>
  );
}