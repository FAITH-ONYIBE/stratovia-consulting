"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, Search } from "lucide-react";
import SearchOverlay from "@/components/layout/SearchOverlay";

const industriesMenu = [
  { name: "Financial Services", href: "/industries#financial-services" },
  { name: "Healthcare", href: "/industries#healthcare" },
  { name: "Technology", href: "/industries#technology" },
  { name: "Energy & Resources", href: "/industries#energy" },
  { name: "Consumer Goods", href: "/industries#consumer-goods" },
  { name: "Public Sector", href: "/industries#public-sector" },
  { name: "Manufacturing", href: "/industries#manufacturing" },
];

const capabilitiesMenu = [
  { name: "Strategy & Growth", href: "/capabilities#strategy-growth" },
  { name: "Digital Transformation", href: "/capabilities#digital-transformation" },
  { name: "AI & Advanced Analytics", href: "/capabilities#ai-analytics" },
  { name: "Operations Excellence", href: "/capabilities#operations" },
  { name: "Organization & Leadership", href: "/capabilities#organization-leadership" },
  { name: "Sustainability & ESG", href: "/capabilities#sustainability-esg" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white border-b border-slate-200 shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="max-w-8xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-8 h-8 bg-[#0d1830] flex items-center justify-center">
              <span className="text-[#b8902f] font-display font-bold text-sm">S</span>
            </div>
            <div>
              <span
                className={`font-display font-semibold text-lg tracking-tight transition-colors ${
                  scrolled ? "text-[#0d1830]" : "text-white"
                }`}
              >
                Stratovia
              </span>
              <span
                className={`hidden lg:inline text-xs tracking-widest ml-1.5 font-light transition-colors ${
                  scrolled ? "text-slate-500" : "text-slate-300"
                }`}
              >
                CONSULTING
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {/* Industries Mega Menu */}
            <div
              className="relative group"
              onMouseEnter={() => setActiveMenu("industries")}
              onMouseLeave={() => setActiveMenu(null)}
            >
              <button
                className={`flex items-center gap-1 text-sm font-medium tracking-wide transition-colors ${
                  scrolled ? "text-slate-700 hover:text-[#0d1830]" : "text-slate-200 hover:text-white"
                }`}
              >
                Industries
                <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180" />
              </button>
              {activeMenu === "industries" && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 w-64">
                  <div className="bg-white border border-slate-100 shadow-xl py-3">
                    {industriesMenu.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="block px-5 py-2.5 text-sm text-slate-700 hover:bg-slate-50 hover:text-[#0d1830] transition-colors"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Capabilities Mega Menu */}
            <div
              className="relative group"
              onMouseEnter={() => setActiveMenu("capabilities")}
              onMouseLeave={() => setActiveMenu(null)}
            >
              <button
                className={`flex items-center gap-1 text-sm font-medium tracking-wide transition-colors ${
                  scrolled ? "text-slate-700 hover:text-[#0d1830]" : "text-slate-200 hover:text-white"
                }`}
              >
                Capabilities
                <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180" />
              </button>
              {activeMenu === "capabilities" && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 w-72">
                  <div className="bg-white border border-slate-100 shadow-xl py-3">
                    {capabilitiesMenu.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="block px-5 py-2.5 text-sm text-slate-700 hover:bg-slate-50 hover:text-[#0d1830] transition-colors"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {[
              { label: "Insights", href: "/insights" },
              { label: "Case Studies", href: "/case-studies" },
              { label: "About", href: "/about" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium tracking-wide hover-underline transition-colors ${
                  scrolled ? "text-slate-700 hover:text-[#0d1830]" : "text-slate-200 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}

            {/* Search icon */}
            <button
              onClick={() => setSearchOpen(true)}
              className={`p-2 cursor-pointer transition-colors ${scrolled ? "text-slate-600 hover:text-[#0d1830]" : "text-slate-300 hover:text-white"}`}
              aria-label="Search"
            >
              <Search className="w-4 h-4" />
            </button>

            <Link
              href="/contact"
              className="ml-2 px-5 py-2.5 bg-[#0d1830] text-white text-sm font-medium tracking-wide hover:bg-[#1a2d57] transition-colors"
            >
              Speak With Us
            </Link>
          </nav>

          {/* Mobile toggle */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={() => setSearchOpen(true)}
              className={`p-2 cursor-pointer transition-colors ${scrolled ? "text-slate-600" : "text-white"}`}
              aria-label="Search"
            >
              <Search className="w-4 h-4" />
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`p-2 transition-colors ${scrolled ? "text-slate-700" : "text-white"}`}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100">
          <div className="px-6 py-4 space-y-1">
            {[
              { label: "Industries", href: "/industries" },
              { label: "Capabilities", href: "/capabilities" },
              { label: "Insights", href: "/insights" },
              { label: "Case Studies", href: "/case-studies" },
              { label: "About", href: "/about" },
              { label: "Contact", href: "/contact" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block py-3 text-slate-700 text-sm font-medium border-b border-slate-50 last:border-0"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Search overlay */}
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}
