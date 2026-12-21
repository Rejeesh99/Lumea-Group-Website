'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import type { LeadershipProfile } from '@/data/leadership';
import { ChevronDown, Linkedin, UserRound, Sparkles, X, ArrowUpRight } from 'lucide-react';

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
    <article className="leadership-card group relative flex h-full flex-col overflow-hidden rounded-[1.65rem] border border-white/[.11] bg-[#0A203C] shadow-[0_20px_55px_rgba(0,10,30,.24)] transition duration-500 hover:-translate-y-1.5 hover:border-white/25 hover:shadow-[0_28px_70px_rgba(0,10,30,.34)]" style={{ animationDelay: `${index * 90}ms` }}>
      <div className="pointer-events-none absolute -right-16 -top-20 h-52 w-52 rounded-full blur-3xl opacity-70" style={{ background: accentSoft }} />
      <div className="relative p-3 sm:p-4">
        <div className="relative aspect-[4/4.35] overflow-hidden rounded-[1.2rem] border border-white/10 bg-[#07172B]">
          {profile.photo && !photoFailed ? <img src={profile.photo} alt={`Portrait of ${profile.name}`} loading="lazy" onError={() => setPhotoFailed(true)} className="h-full w-full object-cover object-[center_18%] transition duration-700 group-hover:scale-[1.045]" /> : <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_50%_30%,#21496A,#07172B_72%)] text-slate-300"><UserRound className="h-16 w-16 opacity-60" aria-hidden="true" /></div>}
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#06172B]/75 to-transparent" />
          <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#06172B]/75 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[.18em] text-white backdrop-blur-md"><span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: accentColor }} />{String(index + 1).padStart(2, '0')} · LUMEA</span>
        </div>
      </div>
      <div className="relative flex flex-1 flex-col px-5 pb-5 pt-1 sm:px-6 sm:pb-6">
        <h2 className="font-display text-xl font-bold leading-snug tracking-[-.02em] text-white sm:text-[1.35rem]">{profile.name}</h2>
        <p className="mt-2 min-h-[3rem] text-[13px] font-semibold leading-6" style={{ color: accentColor }}>{profile.designation}</p>
        <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4">
          <button type="button" aria-expanded={expanded} onClick={() => setExpanded(value => !value)} className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4" style={{ borderColor: accentColor + '55', backgroundColor: accentSoft }}>
            {expanded ? 'Show Less' : 'View Profile'}<ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`} />
          </button>
          {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`View ${profile.name} on LinkedIn`} className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-slate-300 transition hover:border-white/30 hover:text-white"><Linkedin className="h-4 w-4" /></a>}
        </div>
        {expanded && <div className="leadership-bio mt-4 border-t border-white/10 pt-4"><p className="text-sm leading-7 text-[#D4E2EF]">{profile.biography}</p></div>}
      </div>
    </article>
  );
}

function DirectorShowcase({ profiles, accentColor, boardType }: { profiles: LeadershipProfile[]; accentColor: string; boardType: 'Directors' | 'Advisors' }) {
  const [selected, setSelected] = useState<LeadershipProfile | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [failedPhotos, setFailedPhotos] = useState<string[]>([]);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected]);

  useEffect(() => {
    if (!selected) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, [selected]);

  const duration = reduceMotion ? 0.01 : 0.58;

  return (
    <section aria-label={boardType === 'Directors' ? 'Board of Directors' : 'Advisory Council'} className="relative">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div><p className="text-[10px] font-bold uppercase tracking-[.24em]" style={{ color: accentColor }}>{boardType === 'Directors' ? 'The people behind our purpose' : 'Experience and insight for the journey ahead'}</p><h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">{boardType === 'Directors' ? 'Leadership, in focus.' : 'Perspective, in focus.'}</h2><p className="mt-2 max-w-2xl text-sm leading-6 text-[#AFC4D8]">{boardType === 'Directors' ? 'Meet the people shaping our direction, standards and ambition.' : 'Explore the profiles and perspectives supporting the LUMEA vision.'}</p></div>
        <span className="rounded-full border border-white/10 bg-white/[.04] px-4 py-2 text-xs font-semibold text-[#B8CADD]">{String(profiles.length).padStart(2, '0')} {boardType} <span className="mx-1 text-white/30">/</span> Select a portrait to explore</span>
      </div>

      <motion.div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5 lg:gap-3 xl:gap-4" onMouseLeave={() => setHovered(null)}>
        {profiles.map((profile, index) => {
          const isHovered = hovered === profile.id;
          const hasHover = hovered !== null;
          const failed = failedPhotos.includes(profile.id);
          return (
            <motion.button key={profile.id} type="button" layout layoutId={`director-panel-${profile.id}`} onMouseEnter={() => setHovered(profile.id)} onFocus={() => setHovered(profile.id)} onBlur={() => setHovered(null)} onClick={() => setSelected(profile)} aria-label={`Open profile for ${profile.name}`} className="group relative min-w-0 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#65D4FF]" animate={{ opacity: hasHover && !isHovered ? 0.48 : 1, filter: hasHover && !isHovered ? 'blur(2.5px) saturate(.72)' : 'blur(0px) saturate(1)', y: isHovered ? -7 : 0, scale: isHovered ? 1.025 : 1 }} transition={{ duration: reduceMotion ? 0.01 : 0.55, ease: [0.22, 1, 0.36, 1] }}>
              <div className="relative aspect-[3/4.05] overflow-hidden rounded-[1.2rem] border border-white/15 bg-[#0A2038] shadow-[0_18px_45px_rgba(0,0,0,.25)] transition-shadow duration-500 group-hover:shadow-[0_25px_60px_rgba(0,0,0,.42)] sm:rounded-[1.45rem]">
                {profile.photo && !failed ? <motion.img layoutId={`director-image-${profile.id}`} src={profile.photo} alt={`Portrait of ${profile.name}`} loading={index < 3 ? 'eager' : 'lazy'} onError={() => setFailedPhotos(items => [...items, profile.id])} className="h-full w-full object-cover object-[center_18%]" animate={{ scale: isHovered ? 1.095 : 1, filter: isHovered ? 'brightness(1.1) contrast(1.06)' : 'brightness(.91) contrast(1)' }} transition={{ duration, ease: [0.22, 1, 0.36, 1] }} /> : <div className="flex h-full items-center justify-center text-slate-300"><UserRound className="h-14 w-14 opacity-50" /></div>}
                <div className="absolute inset-0 bg-gradient-to-t from-[#030B16] via-[#06162B]/10 to-transparent" />
                <div className="absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/10 transition duration-500 group-hover:ring-[#9BDFFF]/65" />
                <span className="absolute left-3 top-3 rounded-full border border-white/20 bg-[#06162B]/70 px-2.5 py-1.5 text-[9px] font-bold tracking-[.18em] text-white backdrop-blur-md">{String(index + 1).padStart(2, '0')}</span>
                <span className="absolute bottom-4 left-4 right-4 translate-y-1 transition duration-500 group-hover:translate-y-0"><span className="block font-display text-base font-bold leading-tight text-white sm:text-lg">{profile.name}</span><span className="mt-2 block text-[10px] font-semibold leading-4 text-[#BFE8FF] sm:text-[11px]">{profile.designation}</span><span className="mt-4 inline-flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[.18em] text-white/85 opacity-80">Explore profile <ArrowUpRight className="h-3 w-3" /></span></span>
              </div>
            </motion.button>
          );
        })}
      </motion.div>

      <AnimatePresence>
        {selected && (
          <motion.div className="fixed inset-0 z-[100] overflow-y-auto overscroll-contain bg-[#020812]/75 px-3 py-4 backdrop-blur-xl sm:px-6 sm:py-8 lg:px-10" role="dialog" aria-modal="true" aria-label={`${boardType === 'Directors' ? 'Director' : 'Advisor'} profile: ${selected.name}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration }}>
            <motion.button type="button" aria-label="Close director profile" className="absolute inset-0 h-full w-full cursor-default" onClick={() => setSelected(null)} />
            <motion.article layoutId={`director-panel-${selected.id}`} className="relative z-10 mx-auto grid w-full max-w-6xl overflow-visible rounded-[1.5rem] border border-white/15 bg-[#091B30] shadow-[0_35px_120px_rgba(0,0,0,.62)] sm:rounded-[2rem] lg:min-h-[min(700px,82vh)] lg:grid-cols-[.88fr_1.12fr]" transition={{ duration, ease: [0.22, 1, 0.36, 1] }}>
              <div className="relative min-h-[300px] overflow-hidden rounded-t-[1.5rem] bg-[#071321] sm:min-h-[390px] sm:rounded-t-[2rem] lg:min-h-[650px] lg:rounded-l-[2rem] lg:rounded-tr-none">
                {selected.photo && !failedPhotos.includes(selected.id) ? <motion.img layoutId={`director-image-${selected.id}`} src={selected.photo} alt={`Portrait of ${selected.name}`} className="absolute inset-0 h-full w-full object-cover object-[center_18%]" transition={{ duration, ease: [0.22, 1, 0.36, 1] }} /> : <div className="absolute inset-0 flex items-center justify-center text-white/40"><UserRound className="h-24 w-24" /></div>}
                <div className="absolute inset-0 bg-gradient-to-t from-[#061323]/90 via-transparent to-[#061323]/10 lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#091B30]/25" />
                <div className="absolute bottom-5 left-5 rounded-full border border-white/20 bg-[#06162B]/65 px-4 py-2 text-[10px] font-bold uppercase tracking-[.2em] text-white backdrop-blur-lg">LUMEA GROUP · LEADERSHIP</div>
              </div>
              <div className="relative flex min-w-0 flex-col px-6 pb-8 pt-7 sm:px-9 sm:pb-10 sm:pt-9 lg:px-12 lg:py-12">
                <button type="button" onClick={() => setSelected(null)} aria-label="Close profile" className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[.06] text-white transition hover:border-white/40 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-6 sm:top-6"><X className="h-5 w-5" /></button>
                <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduceMotion ? 0 : .16, duration: .45 }}>
                  <p className="text-[10px] font-bold uppercase tracking-[.24em]" style={{ color: accentColor }}>{boardType === 'Directors' ? 'Director profile' : 'Advisor profile'} <span className="mx-2 text-white/25">/</span> {boardType === 'Directors' ? 'Executive leadership' : 'Advisory council'}</p>
                  <h2 className="mt-5 max-w-xl pr-8 font-display text-3xl font-extrabold leading-[1.08] tracking-[-.04em] text-white sm:text-4xl lg:text-5xl">{selected.name}</h2>
                  <p className="mt-4 max-w-xl text-sm font-semibold leading-6 sm:text-base" style={{ color: accentColor }}>{selected.designation}</p>
                </motion.div>
                <motion.div className="my-7 h-px w-full bg-gradient-to-r from-white/30 via-white/10 to-transparent" initial={{ scaleX: 0, transformOrigin: 'left' }} animate={{ scaleX: 1 }} transition={{ delay: reduceMotion ? 0 : .28, duration: .55 }} />
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduceMotion ? 0 : .32, duration: .5 }}>
                  <p className="mb-3 text-[10px] font-bold uppercase tracking-[.22em] text-[#8DAAC2]">Biography</p>
                  <p className="whitespace-pre-line text-[14px] leading-[1.9] text-[#D5E1EC] sm:text-[15px]">{selected.biography}</p>
                </motion.div>
                {selected.linkedin && <motion.a href={selected.linkedin} target="_blank" rel="noopener noreferrer" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduceMotion ? 0 : .45 }} className="mt-8 inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/[.05] px-5 py-3 text-xs font-bold text-white transition hover:border-white/35 hover:bg-white/10"><Linkedin className="h-4 w-4" /> Professional profile <ArrowUpRight className="h-3.5 w-3.5" /></motion.a>}
                <p className="mt-9 border-t border-white/10 pt-5 text-[9px] font-semibold uppercase tracking-[.2em] text-[#7893AA]">Experience <span className="mx-2 text-white/25">·</span> Perspective <span className="mx-2 text-white/25">·</span> Progress</p>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export function LeadershipPage({ title, eyebrow, description, profiles, accent }: LeadershipPageProps) {
  const directorOrder = ['Vijayaraj Biju S.R.', 'Rajeev Aalinkeel', 'Shibu Itty Mathew', 'Rajesh R', 'Sooraj V P'];
  const orderedProfiles = title === 'Our Directors'
    ? [...profiles].sort((a, b) => directorOrder.indexOf(a.name) - directorOrder.indexOf(b.name))
    : profiles;
  const isDirectors = title === 'Our Directors';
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
      <div className="relative mx-auto w-full max-w-[1600px] px-4 pb-20 pt-12 sm:px-6 sm:pt-16 md:px-8 md:pb-28">
        <header className="relative mb-12 overflow-hidden rounded-[2rem] border border-white/[.12] bg-[linear-gradient(120deg,rgba(10,31,57,.96),rgba(9,42,73,.88))] px-7 py-10 shadow-[0_30px_90px_rgba(0,0,0,.24)] sm:mb-16 sm:px-12 sm:py-14 md:py-16">
          <div className="pointer-events-none absolute -right-12 -top-28 h-80 w-80 rounded-full border border-white/[.07]" /><div className="pointer-events-none absolute -right-1 -top-16 h-56 w-56 rounded-full border border-white/[.07]" /><div className="pointer-events-none absolute right-20 top-12 h-32 w-32 rounded-full blur-3xl" style={{ background: accentSoft }} />
          <div className="relative max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[10px] font-bold uppercase tracking-[.22em]" style={{ borderColor: accentColor + '44', backgroundColor: accentSoft, color: accentColor }}><Sparkles className="h-3.5 w-3.5" /> LUMEA GROUP · {boardLabel}</div>
            <h1 className="mt-6 font-display text-4xl font-extrabold tracking-[-.045em] text-white sm:text-5xl md:text-6xl">{title}</h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-[#C6D8E8] sm:text-base sm:leading-8">{description}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-[10px] font-bold uppercase tracking-[.2em] text-[#91AFC5]"><span className="h-px w-10" style={{ background: accentColor }} />Experience <span className="text-white/25">/</span> Perspective <span className="text-white/25">/</span> Progress</div>
          </div>
        </header>
        {<DirectorShowcase profiles={orderedProfiles} accentColor={accentColor} boardType={isDirectors ? 'Directors' : 'Advisors'} />}{false && <>
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4"><div><p className="text-[10px] font-bold uppercase tracking-[.24em]" style={{ color: accentColor }}>{eyebrow}</p><h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">Guidance that strengthens our vision</h2></div><span className="rounded-full border border-white/10 bg-white/[.04] px-4 py-2 text-xs font-semibold text-[#B8CADD]">{String(orderedProfiles.length).padStart(2, '0')} Profiles</span></div>
          <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">{orderedProfiles.map((profile, index) => <ProfileCard key={profile.id} profile={profile} index={index} accent={accent} />)}</div>
        </>}
      </div>
    </div>
  );
}
