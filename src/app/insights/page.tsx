import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { AlertCircle, ArrowRight } from 'lucide-react';
import { RESEARCH_AREAS, RESEARCH_NOTE } from '@/data/insights';

export const metadata: Metadata = {
  title: 'Insights & Research — Authentic Operational Perspectives',
  description: 'Technical briefs, architectural analyses, and pedagogical perspectives from LUMEA Group across cybersecurity, applied AI, healthcare pedagogy, and global education.',
};

export default function InsightsPage() {
  return (
    <section className="min-h-screen w-full bg-[linear-gradient(145deg,#03142F_0%,#062B59_52%,#041838_100%)] text-[#E2F0FF] py-20 md:py-28 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs uppercase tracking-widest font-mono text-[#53CBFF] font-semibold">
            Applied Thought Leadership
          </span>
          <h1 className="text-5xl sm:text-6xl font-extrabold text-white tracking-tight font-display">
            Insights &amp; Operational Research
          </h1>
          <p className="text-base text-[#D3E6FA] leading-relaxed">
            Applied research briefs, security advisories, and educational analyses reflecting our active focus areas across defensive cyber, clinical simulation, and international mobility.
          </p>
        </div>

        {/* Editorial Transparency Notice */}
        <div className="max-w-4xl mx-auto p-5 rounded-2xl bg-[#072147]/90 border border-sky-300/25 flex items-start gap-4 text-xs text-[#D3E6FA] leading-relaxed shadow-[0_16px_42px_rgba(0,10,30,0.3)]">
          <AlertCircle className="w-5 h-5 text-[#53CBFF] shrink-0 mt-0.5" />
          <div className="space-y-1">
            <strong className="block text-white font-semibold text-sm">
              {RESEARCH_NOTE.headline}
            </strong>
            <p>{RESEARCH_NOTE.disclaimer}</p>
          </div>
        </div>

        {/* Research Grid */}
        <div className="space-y-8">
          {RESEARCH_AREAS.map((res) => (
            <article
              key={res.id}
              className="p-8 rounded-3xl bg-[#072147]/90 border border-sky-300/25 hover:border-[#53CBFF]/50 transition-colors space-y-6 shadow-[0_18px_48px_rgba(0,10,30,0.32)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-sky-300/20">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono uppercase px-3 py-1 rounded-full bg-[#041632] border border-sky-300/30 text-[#53CBFF] font-semibold">
                    {res.category}
                  </span>
                  <span className="text-xs text-[#BBD7F2] font-mono">{res.readTime}</span>
                </div>
                <span className="text-xs font-mono text-[#BBD7F2]">{res.date}</span>
              </div>

              <div className="space-y-3">
                <h2 className="text-2xl sm:text-3xl font-bold text-white font-display">
                  {res.title}
                </h2>
                <p className="text-sm sm:text-base text-[#D3E6FA] leading-relaxed">
                  {res.abstract}
                </p>
              </div>

              {/* Key Insights Callout */}
              <div className="p-5 rounded-2xl bg-[#041632]/90 border border-sky-300/20 space-y-2">
                <div className="text-[11px] uppercase tracking-wider font-semibold text-[#53CBFF] font-mono">
                  Key Analytical Takeaways:
                </div>
                <ul className="space-y-1.5 text-xs sm:text-sm text-[#D8EBFF]">
                  {res.keyInsights.map((insight, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[#53CBFF] font-bold">•</span>
                      <span>{insight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-xs text-[#BBD7F2]">
                <span>Operating Context: <strong className="text-white">{res.focusVertical}</strong></span>
                <Link
                  href={`/contact?brand=${res.focusVertical.toLowerCase().includes('cyber') ? 'cyber' : res.focusVertical.toLowerCase().includes('nursing') ? 'nursing' : 'skill'}`}
                  className="text-[#53CBFF] font-semibold hover:text-white hover:underline inline-flex items-center gap-1"
                >
                  <span>Discuss This Research Topic</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
