'use client';

import React, { useState } from 'react';
import type { LeadershipProfile } from '@/data/leadership';
import { ChevronDown, Linkedin, UserRound, Sparkles } from 'lucide-react';

interface LeadershipPageProps {
  title: string;
  eyebrow: string;
  description: string;
  profiles: LeadershipProfile[];
  accent: 'blue' | 'rose';
  minimalProfiles?: boolean;
}

function ProfileCard({ profile, index, accent }: { profile: LeadershipProfile; index: number; accent: 'blue' | 'rose' }) {
  const [expanded, setExpanded] = useState(false);
  const [photoFailed, setPhotoFailed] = useState(false);
  const cyan = accent === 'blue';
  const accentColor = cyan ? '#65D4FF' : '#F0A6C5';
  const accentSoft = cyan ? 'rgba(101,212,255,.13)' : 'rgba(240,166,197,.13)';

  return (
    <article
      className="leadership-card group relative flex h-full flex-col overflow-hidden rounded-[1.65rem] border border-white/[.11] bg-[#0A203C] shadow-[0_20px_55px_rgba(0,10,30,.24)] transition duration-500 hover:-translate-y-1.5 hover:border-white/25 hover:shadow-[0_28px_70px_rgba(0,10,30,.34)]"
      style={{ animationDelay: `${index * 90}ms` }}
    >
      <div className="pointer-events-none absolute -right-16 -top-20 h-52 w-52 rounded-full blur-3xl opacity-70" style={{ background: accentSoft }} />
      <div className="relative p-3 sm:p-4">
        <div className="relative aspect-[4/4.35] overflow-hidden rounded-[1.2rem] border border-white/10 bg-[#07172B]">
          {profile.photo && !photoFailed ? (
            <img
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              loading="lazy"
              onError={() => setPhotoFailed(true)}
              className="h-full w-full object-cover object-[center_18%] transition duration-700 group-hover:scale-[1.045]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_50%_30%,#21496A,#07172B_72%)] text-slate-300">
              <UserRound className="h-16 w-16 opacity-60" aria-hidden="true" />
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#06172B]/75 to-transparent" />
          <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#06172B]/75 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[.18em] text-white backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: accentColor }} />
            {String(index + 1).padStart(2, '0')} · LUMEA
          </span>
        </div>
      </div>

      <div className="relative flex flex-1 flex-col px-5 pb-5 pt-1 sm:px-6 sm:pb-6">
        <h2 className="font-display text-xl font-bold leading-snug tracking-[-.02em] text-white sm:text-[1.35rem]">{profile.name}</h2>
        <p className="mt-2 min-h-[3rem] text-[13px] font-semibold leading-6" style={{ color: accentColor }}>{profile.designation}</p>
        <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4">
          <button
            type="button"
            aria-expanded={expanded}
            onClick={() => setExpanded(value => !value)}
            className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
            style={{ borderColor: accentColor + '55', backgroundColor: accentSoft }}
          >
            {expanded ? 'Show Less' : 'View Profile'}
            <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`} />
          </button>
          {profile.linkedin && (
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`View ${profile.name} on LinkedIn`} className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-slate-300 transition hover:border-white/30 hover:text-white">
              <Linkedin className="h-4 w-4" />
            </a>
          )}
        </div>
        {expanded && (
          <div className="leadership-bio mt-4 border-t border-white/10 pt-4">
            <p className="text-sm leading-7 text-[#D4E2EF]">{profile.biography}</p>
          </div>
        )}
      </div>
    </article>
  );
}

export function LeadershipPage({ title, eyebrow, description, profiles, accent }: LeadershipPageProps) {
  // Keep the Directors page in the approved board sequence regardless of source-array ordering.
  const directorOrder = ['Vijayaraj Biju S.R.', 'Rajeev Aalinkeel', 'Shibu Itty Mathew', 'Rajesh R', 'Sooraj V P'];
  const orderedProfiles = title === 'Our Directors'
    ? [...profiles].sort((a, b) => directorOrder.indexOf(a.name) - directorOrder.indexOf(b.name))
    : profiles;
  // Keep names and biographies in the approved order, but swap only the portrait assets: 1↔3 and 4↔5.
  const displayProfiles = title === 'Our Directors' && orderedProfiles.length >= 5
    ? orderedProfiles.map((profile, index) => {
        const photoSourceIndex = [2, 1, 0, 4, 3][index];
        return { ...profile, photo: orderedProfiles[photoSourceIndex]?.photo ?? profile.photo };
      })
    : orderedProfiles;
  const cyan = accent === 'blue';
  const accentColor = cyan ? '#65D4FF' : '#F0A6C5';
  const accentSoft = cyan ? 'rgba(101,212,255,.13)' : 'rgba(240,166,197,.13)';
  const boardLabel = cyan ? 'Board of Directors' : 'Advisory Council';

  return (
    <div className="lumea-leadership-page relative isolate min-h-screen overflow-hidden bg-[#06162B] text-white">
      <style>{`
        @keyframes leadership-enter { from { opacity: 0; transform: translateY(22px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes leadership-glow { 0%,100% { opacity:.45; transform:scale(1); } 50% { opacity:.8; transform:scale(1.08); } }
        .leadership-card { animation: leadership-enter .7s cubic-bezier(.2,.8,.2,1) both; }
        .leadership-bio { animation: leadership-enter .35s ease-out both; }
        .leadership-ambient { animation: leadership-glow 12s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .leadership-card,.leadership-bio,.leadership-ambient { animation:none !important; } }
      `}</style>

      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="leadership-ambient absolute -right-48 -top-56 h-[42rem] w-[42rem] rounded-full blur-[130px]" style={{ background: accentSoft }} />
        <div className="absolute -bottom-64 -left-48 h-[38rem] w-[38rem] rounded-full bg-[#1D4E89]/20 blur-[130px]" />
        <div className="absolute inset-0 opacity-[.13]" style={{ backgroundImage: 'linear-gradient(rgba(145,190,225,.12) 1px,transparent 1px),linear-gradient(90deg,rgba(145,190,225,.12) 1px,transparent 1px)', backgroundSize: '64px 64px', maskImage: 'linear-gradient(to bottom,black,transparent 85%)' }} />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-4 pb-20 pt-12 sm:px-6 sm:pt-16 md:px-8 md:pb-28">
        <header className="relative mb-12 overflow-hidden rounded-[2rem] border border-white/[.12] bg-[linear-gradient(120deg,rgba(10,31,57,.96),rgba(9,42,73,.88))] px-7 py-10 shadow-[0_30px_90px_rgba(0,0,0,.24)] sm:mb-16 sm:px-12 sm:py-14 md:py-16">
          <div className="pointer-events-none absolute -right-12 -top-28 h-80 w-80 rounded-full border border-white/[.07]" />
          <div className="pointer-events-none absolute -right-1 -top-16 h-56 w-56 rounded-full border border-white/[.07]" />
          <div className="pointer-events-none absolute right-20 top-12 h-32 w-32 rounded-full blur-3xl" style={{ background: accentSoft }} />
          <div className="relative max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[10px] font-bold uppercase tracking-[.22em]" style={{ borderColor: accentColor + '44', backgroundColor: accentSoft, color: accentColor }}>
              <Sparkles className="h-3.5 w-3.5" /> LUMEA GROUP · {boardLabel}
            </div>
            <h1 className="mt-6 font-display text-4xl font-extrabold tracking-[-.045em] text-white sm:text-5xl md:text-6xl">{title}</h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-[#C6D8E8] sm:text-base sm:leading-8">{description}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-[10px] font-bold uppercase tracking-[.2em] text-[#91AFC5]">
              <span className="h-px w-10" style={{ background: accentColor }} />
              Experience <span className="text-white/25">/</span> Perspective <span className="text-white/25">/</span> Progress
            </div>
          </div>
        </header>

        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.24em]" style={{ color: accentColor }}>{eyebrow}</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">{cyan ? 'Leadership that moves us forward' : 'Guidance that strengthens our vision'}</h2>
          </div>
          <span className="rounded-full border border-white/10 bg-white/[.04] px-4 py-2 text-xs font-semibold text-[#B8CADD]">{String(displayProfiles.length).padStart(2, '0')} {cyan ? 'Directors' : 'Profiles'}</span>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {displayProfiles.map((profile, index) => <ProfileCard key={profile.id} profile={profile} index={index} accent={accent} />)}
        </div>
      </div>
    </div>
  );
}
