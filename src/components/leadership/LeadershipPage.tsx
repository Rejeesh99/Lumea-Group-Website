import React from 'react';
import type { LeadershipProfile } from '@/data/leadership';
import { ArrowUpRight, Linkedin, UserRound } from 'lucide-react';

interface LeadershipPageProps {
  title: string;
  eyebrow: string;
  description: string;
  profiles: LeadershipProfile[];
  accent: 'blue' | 'rose';
  minimalProfiles?: boolean;
}

export function LeadershipPage({ title, eyebrow, description, profiles, accent, minimalProfiles = false }: LeadershipPageProps) {
  const accentText = accent === 'blue' ? 'text-[#53CBFF]' : 'text-[#2DD4BF]';
  const accentHover = accent === 'blue' ? 'hover:bg-[#0B2A59]/90' : 'hover:bg-[#0B2D5C]/90';
  const accentRing = accent === 'blue'
    ? 'border-[#53CBFF]/40 ring-1 ring-[#53CBFF]/20'
    : 'border-[#2DD4BF]/40 ring-1 ring-[#2DD4BF]/20';

  return (
    <div className="lumea-leadership-page relative isolate overflow-hidden bg-jet text-silver">
      <div className={`pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full blur-[120px] ${accent === 'blue' ? 'bg-cerulean/10' : 'bg-rose/10'}`} />
      <div className="relative mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 md:py-28">
        <header className={`mb-12 max-w-4xl space-y-4 md:mb-16 ${minimalProfiles ? "hidden" : ""}`}>
          <p className={`text-xs font-semibold uppercase tracking-[0.22em] ${accentText}`}>{eyebrow}</p>
          <h1 className="font-display text-5xl font-extrabold tracking-tight text-white sm:text-6xl">{title}</h1>
          <p className="max-w-3xl text-base leading-relaxed text-[#D3E6FA] md:text-lg">{description}</p>
        </header>

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {profiles.map((profile, index) => (
            <article
              key={profile.id}
              className={`group flex h-full flex-col rounded-2xl bg-[#072147]/90 p-5 shadow-[0_18px_45px_rgba(0,10,30,0.34)] transition-all duration-300 ${accentHover} ${index === 4 ? 'lg:col-start-2 lg:col-span-2 lg:w-1/2 lg:justify-self-center' : ''}`}
            >
              <div className={`relative mb-5 aspect-[4/3] overflow-hidden rounded-xl border border-transparent bg-[#102d35] ${accentRing}`}>
                {profile.photo ? (
                  <img src={profile.photo} alt={profile.name} className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center gap-3 text-[#9EC4E6]">
                    <UserRound className="h-10 w-10 opacity-85" aria-hidden="true" />
                    {!minimalProfiles && <span className="text-sm font-medium">Add profile photo</span>}
                  </div>
                )}
                {!minimalProfiles && <span className="absolute bottom-3 left-3 rounded-full bg-[#03142F]/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-[#D3E6FA]">
                  Profile {String(index + 1).padStart(2, '0')}
                </span>}
              </div>

              <div className="flex flex-1 flex-col">
                <h2 className="font-display text-xl font-bold text-white">{profile.name}</h2>
                <p className={`mt-1 text-sm font-semibold ${accentText}`}>{profile.designation}</p>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-[#D6E8FA]">{profile.biography}</p>
                {!minimalProfiles && <div className="mt-5 flex items-center justify-between pt-4">
                  <span className="text-xs text-[#9CC0E2]">{accent === 'blue' ? 'Board of Directors' : 'Advisory Board'}</span>
                  {profile.linkedin ? (
                    <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`View ${profile.name} on LinkedIn`} className={`inline-flex items-center gap-1 text-xs font-semibold ${accentText} hover:text-white`}>
                      <Linkedin className="h-4 w-4" />
                      LinkedIn
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  ) : (
                    <span className={`text-xs font-semibold ${accentText}`}>LUMEA Group</span>
                  )}
                </div>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
