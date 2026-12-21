'use client';

import React, { useState } from 'react';
import type { LeadershipProfile } from '@/data/leadership';
import { ArrowUpRight, ChevronDown, Linkedin, UserRound } from 'lucide-react';

interface LeadershipPageProps {
  title: string;
  eyebrow: string;
  description: string;
  profiles: LeadershipProfile[];
  accent: 'blue' | 'rose';
  minimalProfiles?: boolean;
}

function DirectorCard({ profile, index, accent }: { profile: LeadershipProfile; index: number; accent: 'blue' | 'rose' }) {
  const [expanded, setExpanded] = useState(false);
  const [photoFailed, setPhotoFailed] = useState(false);
  const accentText = accent === 'blue' ? 'text-[#65D4FF]' : 'text-[#5EEAD4]';

  return (
    <article
      className="director-profile-card group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#0B2D59] via-[#08254B] to-[#061B38] p-5 shadow-[0_16px_42px_rgba(0,8,28,.24)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#65D4FF]/40 hover:shadow-[0_24px_55px_rgba(0,130,210,.16)] sm:p-6"
      style={{ animationDelay: `${index * 110}ms` }}
    >
      <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#38BDF8]/10 blur-3xl transition-all duration-500 group-hover:bg-[#38BDF8]/20" />
      <div className="relative flex flex-1 flex-col">
        <div className="relative mb-5 aspect-[4/5] w-full overflow-hidden rounded-xl border border-[#65D4FF]/20 bg-[#06172E]">
          {profile.photo && !photoFailed ? (
            <img
              src={profile.photo}
              alt={profile.name}
              loading="lazy"
              onError={() => setPhotoFailed(true)}
              className="h-full w-full object-cover object-[center_18%] transition-transform duration-700 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0D315B] to-[#06172E] text-[#8DE0FF]">
              <UserRound className="h-14 w-14 opacity-70" aria-hidden="true" />
            </div>
          )}
          <span className="absolute left-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-[#06172E]/80 text-xs font-bold tracking-wide text-[#BDEEFF] backdrop-blur">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>
        <h2 className="font-display text-xl font-bold leading-snug text-white sm:text-[1.35rem]">{profile.name}</h2>
        <p className={`mt-2 text-sm font-semibold leading-relaxed ${accentText}`}>{profile.designation}</p>

        <div className="mt-5 border-t border-white/10 pt-4">
          <button
            type="button"
            aria-expanded={expanded}
            onClick={() => setExpanded(value => !value)}
            className={`inline-flex items-center gap-2 rounded-full border border-[#65D4FF]/30 bg-[#65D4FF]/[0.08] px-4 py-2 text-sm font-semibold text-[#BDEEFF] transition-all duration-300 hover:border-[#65D4FF]/60 hover:bg-[#65D4FF]/[0.16] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#65D4FF]`}
          >
            {expanded ? 'Read Less' : 'Read More'}
            <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`} />
          </button>
        </div>

        {expanded && (
          <div className="director-biography-reveal mt-4">
            <p className="text-sm leading-7 text-[#D7E9F8]">{profile.biography}</p>
          </div>
        )}
      </div>
    </article>
  );
}

export function LeadershipPage({ title, eyebrow, description, profiles, accent, minimalProfiles = false }: LeadershipPageProps) {
  const accentText = accent === 'blue' ? 'text-[#53CBFF]' : 'text-[#2DD4BF]';
  const accentHover = accent === 'blue' ? 'hover:bg-[#0B2A59]/90' : 'hover:bg-[#0B2D5C]/90';
  const accentRing = accent === 'blue'
    ? 'border-[#53CBFF]/40 ring-1 ring-[#53CBFF]/20'
    : 'border-[#2DD4BF]/40 ring-1 ring-[#2DD4BF]/20';

  return (
    <div className="lumea-leadership-page relative isolate overflow-hidden bg-jet text-silver">
      <style>{`
        @keyframes director-card-enter {
          from { opacity: 0; transform: translateY(24px) scale(.985); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes director-bio-reveal {
          from { opacity: 0; transform: translateY(9px); clip-path: inset(0 0 100% 0); }
          to { opacity: 1; transform: translateY(0); clip-path: inset(0 0 0 0); }
        }
        .director-profile-card { animation: director-card-enter .7s cubic-bezier(.2,.8,.2,1) both; will-change: transform, opacity; }
        .director-profile-card img { backface-visibility: hidden; }
        @media (hover: hover) and (prefers-reduced-motion: no-preference) {
          .director-profile-card:hover img { filter: saturate(1.06) contrast(1.02); }
        }
        .director-biography-reveal { animation: director-bio-reveal .38s ease-out both; }
        @media (prefers-reduced-motion: reduce) {
          .director-profile-card, .director-biography-reveal { animation: none !important; }
        }
      `}</style>
      <div className={`pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full blur-[120px] ${accent === 'blue' ? 'bg-cerulean/10' : 'bg-rose/10'}`} />
      {minimalProfiles ? (
        <div className="relative mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 md:px-8 md:py-20">
          <header className="relative mb-12 overflow-hidden rounded-[2rem] border border-white/10 bg-[radial-gradient(ellipse_at_top_right,rgba(45,212,191,.15),transparent_42%),linear-gradient(120deg,#07172B_0%,#0A2544_52%,#07182D_100%)] px-7 py-12 shadow-[0_28px_80px_rgba(0,0,0,.24)] sm:mb-16 sm:px-12 sm:py-16">
            <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border border-cyan-100/10" />
            <div className="pointer-events-none absolute -right-5 -top-9 h-44 w-44 rounded-full border border-teal-100/10" />
            <div className="relative max-w-3xl">
              <span className={`inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.28em] ${accentText}`}>
                <span className="h-1.5 w-1.5 rounded-full bg-current shadow-[0_0_12px_currentColor]" />
                LUMEA Group · Leadership & Governance
              </span>
              <h1 className="mt-5 font-display text-4xl font-extrabold tracking-[-0.045em] text-white sm:text-6xl">The Board of Directors</h1>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-[#C5D8E8] sm:text-base">
                Meet the leaders bringing together strategic direction, technology, operational experience and a shared commitment to LUMEA Group’s progress.
              </p>
              <div className="mt-8 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#91AFC5]">
                <span className="h-px w-10 bg-gradient-to-r from-[#53CBFF] to-[#2DD4BF]" />
                Leadership · Experience · Direction
              </div>
            </div>
          </header>
          <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-6 lg:gap-7">
            {profiles.map((profile, index) => (
              <div key={profile.id} className={index === 3 ? 'lg:col-span-2 lg:col-start-2' : index === 4 ? 'lg:col-span-2 lg:col-start-4' : 'lg:col-span-2'}>
                <DirectorCard profile={profile} index={index} accent={accent} />
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="relative mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 md:py-28">
          <header className="mb-12 max-w-4xl space-y-4 md:mb-16">
            <p className={`text-xs font-semibold uppercase tracking-[0.22em] ${accentText}`}>{eyebrow}</p>
            <h1 className="font-display text-5xl font-extrabold tracking-tight text-white sm:text-6xl">{title}</h1>
            <p className="max-w-3xl text-base leading-relaxed text-[#D3E6FA] md:text-lg">{description}</p>
          </header>
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {profiles.map((profile, index) => (
              <article key={profile.id} className={`group flex h-full flex-col rounded-2xl bg-[#072147]/90 p-5 shadow-[0_18px_45px_rgba(0,10,30,0.34)] transition-all duration-300 ${accentHover} ${index === 4 ? 'lg:col-start-2 lg:col-span-2 lg:w-1/2 lg:justify-self-center' : ''}`}>
                <div className={`relative mb-5 aspect-[4/3] overflow-hidden rounded-xl border border-transparent bg-[#102d35] ${accentRing}`}>
                  {profile.photo ? <img src={profile.photo} alt={profile.name} className="h-full w-full object-cover" /> : <div className="flex h-full items-center justify-center text-[#9EC4E6]"><UserRound className="h-10 w-10 opacity-85" aria-hidden="true" /></div>}
                </div>
                <div className="flex flex-1 flex-col">
                  <h2 className="font-display text-xl font-bold text-white">{profile.name}</h2>
                  <p className={`mt-1 text-sm font-semibold ${accentText}`}>{profile.designation}</p>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-[#D6E8FA]">{profile.biography}</p>
                  <div className="mt-5 flex items-center justify-between pt-4">
                    <span className="text-xs text-[#9CC0E2]">Advisory Board</span>
                    {profile.linkedin ? <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`View ${profile.name} on LinkedIn`} className={`inline-flex items-center gap-1 text-xs font-semibold ${accentText} hover:text-white`}><Linkedin className="h-4 w-4" />LinkedIn<ArrowUpRight className="h-3 w-3" /></a> : <span className={`text-xs font-semibold ${accentText}`}>LUMEA Group</span>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
