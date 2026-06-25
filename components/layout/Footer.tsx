"use client";
import Link from "next/link";
import { ExternalLink, Share2, Mail } from "lucide-react";

const footerLinks = {
  Capabilities: [
    { label: "Strategy & Growth", href: "/capabilities#strategy-growth" },
    { label: "Digital Transformation", href: "/capabilities#digital-transformation" },
    { label: "AI & Analytics", href: "/capabilities#ai-analytics" },
    { label: "Operations Excellence", href: "/capabilities#operations" },
    { label: "Sustainability & ESG", href: "/capabilities#sustainability-esg" },
  ],
  Industries: [
    { label: "Financial Services", href: "/industries#financial-services" },
    { label: "Healthcare", href: "/industries#healthcare" },
    { label: "Technology", href: "/industries#technology" },
    { label: "Energy & Resources", href: "/industries#energy" },
    { label: "Public Sector", href: "/industries#public-sector" },
  ],
  "The Firm": [
    { label: "About Stratovia", href: "/about" },
    { label: "Leadership", href: "/about#leadership" },
    { label: "Insights", href: "/insights" },
    { label: "Case Studies", href: "/case-studies" },
    { label: "Contact", href: "/contact" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#04070f] text-white">
      {/* Top CTA band */}
      <div className="border-b border-white/10">
        <div className="max-w-8xl mx-auto px-6 lg:px-10 py-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div>
            <p className="text-xs tracking-widest text-[#b8902f] uppercase mb-3">Start a Conversation</p>
            <h3 className="font-display text-3xl lg:text-4xl font-medium text-white max-w-xl">
              Ready to navigate complexity and create lasting value?
            </h3>
          </div>
          <Link
            href="/contact"
            className="shrink-0 px-8 py-4 border border-white text-white text-sm font-medium tracking-wide hover:bg-white hover:text-[#0d1830] transition-colors"
          >
            Speak With Our Team
          </Link>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-8xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-[#0d1830] border border-white/20 flex items-center justify-center">
                <span className="text-[#b8902f] font-display font-bold text-sm">S</span>
              </div>
              <span className="font-display font-semibold text-lg">Stratovia Consulting</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              A global management and technology consulting firm helping organizations navigate complexity and create lasting value.
            </p>
            <div className="mt-8">
              <p className="text-xs tracking-widest text-slate-500 uppercase mb-3">Global Headquarters</p>
              <p className="text-slate-400 text-sm">One Stratovia Plaza</p>
              <p className="text-slate-400 text-sm">New York, NY 10004</p>
              <p className="text-slate-400 text-sm mt-1">+1 (212) 555 0100</p>
            </div>
            <div className="mt-8 flex items-center gap-4">
              <a href="#" aria-label="LinkedIn" className="text-slate-500 hover:text-[#b8902f] transition-colors">
                <ExternalLink className="w-4 h-4" />
              </a>
              <a href="#" aria-label="X / Twitter" className="text-slate-500 hover:text-[#b8902f] transition-colors">
                <Share2 className="w-4 h-4" />
              </a>
              <a href="mailto:enquiries@stratovia.com" aria-label="Email" className="text-slate-500 hover:text-[#b8902f] transition-colors">
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Nav columns */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <p className="text-xs tracking-widest text-[#b8902f] uppercase mb-5">{section}</p>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="mt-16 pt-10 border-t border-white/10">
          <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6 justify-between">
            <div>
              <p className="text-sm font-medium text-white mb-1">Stratovia Insights</p>
              <p className="text-xs text-slate-500">Receive our latest research and thought leadership.</p>
            </div>
            <form className="flex gap-0 w-full lg:w-auto" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your work email"
                className="px-4 py-2.5 bg-white/5 border border-white/15 text-white text-sm placeholder:text-slate-600 focus:outline-none focus:border-[#b8902f] w-full lg:w-72 transition-colors"
              />
              <button
                type="submit"
                className="px-5 py-2.5 bg-[#b8902f] text-white text-sm font-medium shrink-0 hover:bg-[#9d7a27] transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col lg:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-600">
            © {new Date().getFullYear()} Stratovia Consulting. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {["Privacy Policy", "Terms of Use", "Cookie Policy", "Accessibility"].map((item) => (
              <a key={item} href="#" className="text-xs text-slate-600 hover:text-slate-400 transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
