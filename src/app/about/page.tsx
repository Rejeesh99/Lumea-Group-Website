import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Shield, BrainCircuit, GraduationCap, Globe2, Lightbulb, Users, Target, Eye, ArrowRight, MapPin } from 'lucide-react';
import { CONTACT_INFO } from '@/data/brands';

export const metadata: Metadata = {
  title: 'About LUMEA Group — Technology, Cybersecurity & Learning',
  description: 'LUMEA Group is a technology company headquartered in Kochi, Kerala, India, building cybersecurity solutions and intelligent learning technologies.',
};

const capabilities = [
  {
    title: 'Cybersecurity Solutions',
    description: 'Through LumeaCyber, we provide cybersecurity, AI and data-science solutions for defence, fintech and MSME sectors, with a focus on digital security and trust.',
    icon: Shield,
  },
  {
    title: 'Learning Technology',
    description: 'We develop AI-powered learning platforms, VR simulations and mobile learning apps, including LumeaNursing and LumeaSkill, to make quality education more accessible.',
    icon: GraduationCap,
  },
  {
    title: 'Intelligent Products',
    description: 'We build technology products that bring together software, artificial intelligence, data science and accessible digital experiences.',
    icon: BrainCircuit,
  },
];

const reasons = [
  { title: 'Learning & Security Expertise', description: 'Cybersecurity solutions and AI-powered learning technologies brought together under one group.', icon: Shield },
  { title: 'Innovation with Purpose', description: 'Practical AI, VR and data-driven solutions designed around real-world challenges.', icon: Lightbulb },
  { title: 'Industry-Focused Approach', description: 'Solutions shaped for the needs of defence, fintech, MSME, healthcare and education sectors.', icon: Users },
  { title: 'Accessible Learning', description: 'Flexible digital platforms designed to support learning across devices and borders.', icon: GraduationCap },
  { title: 'Global Perspective', description: 'Technology and educational opportunities designed for learners and organisations worldwide.', icon: Globe2 },
];

const brands = [
  { name: 'LumeaCyber', tagline: 'Protect Your Digital World', href: '/brands/lumeacyber', accent: 'text-cerulean' },
  { name: 'LumeaNursing', tagline: 'Empowering Those Who Care', href: '/brands/lumeanursing', accent: 'text-teal-300' },
  { name: 'LumeaSkill', tagline: 'Crafted for Growth', href: '/brands/lumeaskill', accent: 'text-rose' },
  { name: 'LumeaGo', tagline: 'Study Beyond Borders', href: '/brands/lumeago', accent: 'text-amber-300' },
];

export default function AboutPage() {
  return (
    <main className="bg-jet text-silver">
      <section className="relative overflow-hidden border-b border-graphite/70 px-4 py-20 sm:px-6 md:py-28">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(0,174,239,0.14),transparent_60%)]" />
        <div className="relative mx-auto max-w-5xl space-y-6 text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-cerulean">About LUMEA Group</span>
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl">Intelligent technology.<br /><span className="text-cerulean">Human progress.</span></h1>
          <p className="mx-auto max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
            LUMEA Group is a technology company headquartered in Kochi, Kerala, India. We build cybersecurity solutions, AI and data-science products, intelligent learning platforms, VR training systems and language-learning apps for organisations and learners.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link href="/brands" className="inline-flex items-center gap-2 rounded-full bg-cerulean px-6 py-3 text-sm font-semibold text-jet transition hover:bg-cerulean-400">Explore our brands <ArrowRight className="h-4 w-4" /></Link>
            <Link href="/contact" className="rounded-full border border-graphite px-6 py-3 text-sm font-semibold text-white transition hover:border-cerulean">Get in touch</Link>
          </div>
          <p className="inline-flex items-center gap-2 pt-2 text-xs text-silver"><MapPin className="h-4 w-4 text-cerulean" /> Kochi, Kerala, India</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-20">
        <article className="rounded-3xl border border-graphite bg-charcoal/70 p-8 sm:p-10">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-cerulean/10 text-cerulean"><Target className="h-6 w-6" /></div>
          <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cerulean">Our Mission</p>
          <h2 className="mb-4 font-display text-2xl font-bold text-white sm:text-3xl">Technology that creates meaningful change.</h2>
          <p className="leading-relaxed text-slate-300">To build intelligent, secure and accessible technology that transforms how people learn and how organisations protect their digital world.</p>
        </article>
        <article className="rounded-3xl border border-graphite bg-charcoal/70 p-8 sm:p-10">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-rose/10 text-rose"><Eye className="h-6 w-6" /></div>
          <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-rose">Our Vision</p>
          <h2 className="mb-4 font-display text-2xl font-bold text-white sm:text-3xl">A trusted name in security and learning.</h2>
          <p className="leading-relaxed text-slate-300">To be a globally trusted company, recognised for cybersecurity solutions that help keep the digital world safe and learning technology that unlocks human potential.</p>
        </article>
      </section>

      <section className="border-y border-graphite/70 bg-charcoal/35 px-4 py-16 sm:px-6 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cerulean">What We Do</span>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl">Technology built around real needs.</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {capabilities.map(({ title, description, icon: Icon }) => (
              <article key={title} className="rounded-2xl border border-graphite bg-jet/80 p-7 transition hover:-translate-y-1 hover:border-cerulean/50">
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-cerulean/10 text-cerulean"><Icon className="h-5 w-5" /></div>
                <h3 className="mb-3 text-xl font-bold text-white">{title}</h3>
                <p className="text-sm leading-relaxed text-slate-300">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20">
        <div className="mb-10 text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cerulean">Our Product Brands</span>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl">Four brands. One shared purpose.</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {brands.map((brand) => (
            <Link key={brand.name} href={brand.href} className="group rounded-2xl border border-graphite bg-charcoal/70 p-6 transition hover:-translate-y-1 hover:border-cerulean/50">
              <h3 className={`text-xl font-bold ${brand.accent}`}>{brand.name}</h3>
              <p className="mt-2 text-sm text-slate-300">{brand.tagline}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-white">Explore brand <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-graphite/70 bg-charcoal/35 px-4 py-16 sm:px-6 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cerulean">Why LUMEA?</span>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl">Intelligent Technology. Trusted Solutions.</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map(({ title, description, icon: Icon }) => (
              <article key={title} className="rounded-2xl border border-graphite bg-jet/80 p-6">
                <Icon className="mb-4 h-6 w-6 text-cerulean" />
                <h3 className="mb-2 text-lg font-bold text-white">{title}</h3>
                <p className="text-sm leading-relaxed text-slate-300">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 md:py-20">
        <div className="mx-auto max-w-4xl rounded-3xl border border-cerulean/30 bg-charcoal p-8 text-center shadow-glass sm:p-12">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cerulean">Our Principle</span>
          <h2 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-4xl">Technology should create opportunity and protect it.</h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-300">We believe technology should expand what people can achieve while helping protect the systems, information and opportunities they depend on.</p>
          <Link href="/contact" className="mt-7 inline-flex items-center gap-2 rounded-full bg-cerulean px-7 py-3 text-sm font-semibold text-jet transition hover:bg-cerulean-400">Connect with LUMEA <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>
    </main>
  );
}
