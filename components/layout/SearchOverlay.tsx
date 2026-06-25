"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { Search, X, ArrowRight } from "lucide-react";
import { insights } from "@/data/insights";
import { caseStudies } from "@/data/caseStudies";
import { capabilities, industries } from "@/data/team";

interface Result {
  title: string;
  category: string;
  href: string;
  excerpt: string;
}

function buildIndex(): Result[] {
  const results: Result[] = [];

  insights.forEach((i) => results.push({
    title: i.title,
    category: i.category,
    href: `/insights/${i.id}`,
    excerpt: i.summary.slice(0, 100) + "...",
  }));

  caseStudies.forEach((cs) => results.push({
    title: cs.title,
    category: cs.industry,
    href: `/case-studies/${cs.id}`,
    excerpt: cs.challenge.slice(0, 100) + "...",
  }));

  capabilities.forEach((c) => results.push({
    title: c.name,
    category: "Capability",
    href: `/capabilities#${c.id}`,
    excerpt: c.description.slice(0, 100) + "...",
  }));

  industries.forEach((ind) => results.push({
    title: ind.name,
    category: "Industry",
    href: `/industries#${ind.id}`,
    excerpt: ind.overview.slice(0, 100) + "...",
  }));

  return results;
}

const allResults = buildIndex();

const quickLinks = [
  { label: "Strategy & Growth", href: "/capabilities#strategy-growth" },
  { label: "AI & Analytics", href: "/capabilities#ai-analytics" },
  { label: "Digital Transformation", href: "/capabilities#digital-transformation" },
  { label: "Healthcare", href: "/industries#healthcare" },
  { label: "ESG", href: "/capabilities#sustainability-esg" },
  { label: "Case Studies", href: "/case-studies" },
];

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function SearchOverlay({ open, onClose }: Props) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Result[]>([]);

  const search = useCallback((q: string) => {
    const term = q.toLowerCase().trim();
    if (!term) { setResults([]); return; }
    const matched = allResults.filter(
      (r) =>
        r.title.toLowerCase().includes(term) ||
        r.category.toLowerCase().includes(term) ||
        r.excerpt.toLowerCase().includes(term)
    ).slice(0, 8);
    setResults(matched);
  }, []);

  useEffect(() => { search(query); }, [query, search]);

  useEffect(() => {
    if (!open) { setQuery(""); setResults([]); }
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[999] bg-[#04070f]/97 flex flex-col px-6 pt-32 pb-10 overflow-y-auto">
      {/* Close */}
      <button
        onClick={onClose}
        className="absolute top-6 right-8 text-slate-500 hover:text-white transition-colors"
        aria-label="Close"
      >
        <X className="w-6 h-6" />
      </button>

      <div className="max-w-2xl mx-auto w-full">
        {/* Input */}
        <div className="relative flex items-center border-b border-white/20 focus-within:border-[#b8902f] transition-colors pb-4 mb-8">
          <Search className="w-5 h-5 text-slate-500 shrink-0 mr-4" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search insights, industries, capabilities..."
            className="w-full bg-transparent text-white text-xl font-display placeholder:text-slate-600 focus:outline-none"
          />
          {query && (
            <button onClick={() => setQuery("")} className="text-slate-500 hover:text-white ml-3">
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Results */}
        {results.length > 0 && (
          <div className="space-y-1 mb-10">
            <p className="text-xs tracking-widest text-slate-600 uppercase font-medium mb-4">
              {results.length} result{results.length !== 1 ? "s" : ""}
            </p>
            {results.map((r, idx) => (
              <Link
                key={idx}
                href={r.href}
                onClick={onClose}
                className="group flex items-start gap-4 p-4 hover:bg-white/5 transition-colors"
              >
                <span className="text-[10px] text-[#b8902f] tracking-widest uppercase font-medium mt-1 w-24 shrink-0">
                  {r.category}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-medium group-hover:text-[#b8902f] transition-colors mb-1">
                    {r.title}
                  </p>
                  <p className="text-slate-500 text-xs leading-relaxed line-clamp-1">{r.excerpt}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-[#b8902f] group-hover:translate-x-1 transition-all shrink-0 mt-0.5" />
              </Link>
            ))}
          </div>
        )}

        {/* No results */}
        {query && results.length === 0 && (
          <p className="text-slate-500 text-sm mb-10">
            No results for <span className="text-white">"{query}"</span>. Try a different term.
          </p>
        )}

        {/* Quick links (shown when no query) */}
        {!query && (
          <div>
            <p className="text-xs tracking-widest text-slate-600 uppercase font-medium mb-4">Quick Links</p>
            <div className="flex flex-wrap gap-2">
              {quickLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={onClose}
                  className="px-4 py-2 border border-white/10 text-slate-400 text-xs hover:border-[#b8902f] hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}