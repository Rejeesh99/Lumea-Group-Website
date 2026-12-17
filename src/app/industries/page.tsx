import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Building2, School, UserCheck, HeartHandshake, CheckCircle2, ArrowRight } from 'lucide-react';
import { AUDIENCE_PATHWAYS } from '@/data/audiences';

export const metadata: Metadata = {
  title: 'Who We Help — Audience Pathways | LUMEA Group',
  description: 'Specialized technology, cybersecurity, healthcare, and educational pathways tailored for businesses, colleges, professionals, and students.',
};

export default function WhoWeHelpPage() {
  const icons: Record<string, React.ReactNode> = {
    businesses: <Building2 className="w-6 h-6 text-[#53CBFF]" />,
    institutions: <School className="w-6 h-6 text-[#2DD4BF]" />,
    professionals: <UserCheck className="w-6 h-6 text-[#60A5FA]" />,
    families: <HeartHandshake className="w-6 h-6 text-[#38BDF8]" />
  };

  return (
    <section className="min-h-screen w-full bg-[linear-gradient(145deg,#03142F_0%,#062B59_52%,#041838_100%)] text-[#E2F0FF] py-16 md:py-24 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto space-y-20">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs uppercase tracking-widest font-mono text-[#53CBFF] font-semibold">
            Tailored Client Pathways
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight font-display">
            Who We Help
          </h1>
          <p className="text-base text-[#D3E6FA] leading-relaxed">
            Whether you are an enterprise executive safeguarding digital perimeters, a nursing college elevating clinical simulation, a working professional building international linguistic fluency, or a family planning study abroad — LUMEA Group provides dedicated pathways.
          </p>
        </div>

        {/* Pathways List */}
        <div className="space-y-16">
          {AUDIENCE_PATHWAYS.map((path) => (
            <section
              key={path.id}
              id={path.id}
              className="p-8 sm:p-12 rounded-3xl bg-[#072147]/90 border border-sky-300/25 space-y-8 scroll-mt-24 shadow-[0_20px_50px_rgba(0,10,30,0.32)]"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-sky-300/20">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#041632] border border-sky-300/30 flex items-center justify-center shrink-0">
                    {icons[path.id]}
                  </div>
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-white font-display">{path.title}</h2>
                    <span className="text-xs font-mono text-[#53CBFF] font-medium">{path.subtitle}</span>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {path.relevantBrands.map(b => (
                    <span key={b} className="text-xs font-semibold px-3 py-1 rounded-full bg-[#041632] border border-sky-300/25 text-[#E2F0FF]">
                      {b}
                    </span>
                  ))}
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#D3E6FA] leading-relaxed">
                {path.description}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Challenges */}
                <div className="space-y-3 p-6 rounded-2xl bg-[#041632]/90 border border-sky-300/20">
                  <h3 className="text-sm uppercase tracking-wider font-bold text-[#67E8F9]">
                    Primary Challenges Addressed:
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#D3E6FA]">
                    {path.keyChallenges.map((ch, cIdx) => (
                      <li key={cIdx} className="flex items-start gap-2">
                        <span className="text-[#67E8F9] font-bold">•</span>
                        <span>{ch}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* How We Help */}
                <div className="space-y-3 p-6 rounded-2xl bg-[#041632]/90 border border-sky-300/20">
                  <h3 className="text-sm uppercase tracking-wider font-bold text-[#53CBFF]">
                    How LUMEA Delivers Value:
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#E2F0FF]">
                    {path.howWeHelp.map((sol, sIdx) => (
                      <li key={sIdx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#53CBFF] shrink-0 mt-0.5" />
                        <span>{sol}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap items-center justify-between gap-4">
                <Link
                  href={`/contact?brand=${path.relevantBrands[0]?.toLowerCase().replace('lumea', '') || 'group'}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-semibold bg-[#00AEEF] text-[#03142F] hover:bg-[#38BDF8] transition-all shadow-[0_8px_24px_rgba(0,174,239,0.28)]"
                >
                  <span>{path.actionCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <span className="text-xs text-[#BBD7F2]">
                  Direct coordinator review in Kochi, Kerala
                </span>
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
