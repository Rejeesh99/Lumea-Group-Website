import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ShieldCheck, GraduationCap, HeartPulse, Globe2, ArrowRight, Target, Eye, Lightbulb, Users, BookOpen } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About LUMEA Group',
  description: 'LUMEA Group is a technology company headquartered in Kochi, Kerala, India.',
};

const brands = [
  { name: 'LumeaCyber', line: 'Protect Your Digital World', href: '/brands/lumeacyber', icon: ShieldCheck, color: '#00AEEF', intro: 'Cybersecurity, AI and data-science solutions.' },
  { name: 'LumeaNursing', line: 'Empowering Those Who Care', href: '/brands/lumeanursing', icon: HeartPulse, color: '#2DD4BF', intro: 'Nursing learning, AI features and VR simulations.' },
  { name: 'LumeaSkill', line: "Crafted for Growth · Language isn't a limit", href: '/brands/lumeaskill', icon: GraduationCap, color: '#FF2E88', intro: 'Skill learning, languages and exam preparation.' },
  { name: 'LumeaGo', line: 'Study Beyond Borders', href: '/brands/lumeago', icon: Globe2, color: '#38BDF8', intro: 'Technology-enabled study-abroad guidance.' },
];

export default function AboutPage() {
  return (
    <main className="bg-jet text-white">
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28">
        <div className="mx-auto max-w-4xl space-y-6 text-center">
          <p className="text-sm font-bold uppercase tracking-[.22em] text-cerulean">ABOUT LUMEA</p>
          <h1 className="font-display text-5xl font-extrabold leading-tight sm:text-6xl">Elevate Your Future</h1>
          <p className="text-lg leading-8 text-slate-100">LUMEA Group is a technology company headquartered in Kochi, Kerala, India. We deliver cybersecurity, AI and data-science solutions for defence, fintech and MSME organisations. We build cybersecurity tools, AI-powered learning platforms, VR training systems and language-learning apps.</p>
        </div>
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          <article className="rounded-3xl border border-cerulean/30 bg-charcoal p-8">
            <Target className="h-8 w-8 text-cerulean" />
            <h2 className="mt-5 text-2xl font-bold text-white">Our Mission</h2>
            <p className="mt-3 text-base leading-7 text-slate-100">To build intelligent, secure and accessible technology that transforms how people learn and how organisations protect their digital world.</p>
          </article>
          <article className="rounded-3xl border border-rose/30 bg-charcoal p-8">
            <Eye className="h-8 w-8 text-rose" />
            <h2 className="mt-5 text-2xl font-bold text-white">Our Vision</h2>
            <p className="mt-3 text-base leading-7 text-slate-100">To be a globally trusted company, recognised for cybersecurity solutions that keep the digital world safe and learning technology that unlocks human potential.</p>
          </article>
        </div>
      </section>

      <section className="border-y border-graphite bg-charcoal/60">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-3xl space-y-4 text-center">
            <p className="text-sm font-bold uppercase tracking-[.2em] text-cerulean">WHAT WE DO</p>
            <h2 className="text-3xl font-extrabold sm:text-4xl">Intelligent technology. Human progress.</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <article className="rounded-2xl border border-graphite bg-jet p-7">
              <ShieldCheck className="h-8 w-8 text-cerulean" />
              <h3 className="mt-4 text-xl font-bold">Cybersecurity Solutions</h3>
              <p className="mt-3 text-base leading-7 text-slate-100">Through LumeaCyber, we provide cybersecurity, AI and data-science solutions for defence, fintech and MSME sectors, ensuring digital security and trust.</p>
            </article>
            <article className="rounded-2xl border border-graphite bg-jet p-7">
              <BookOpen className="h-8 w-8 text-rose" />
              <h3 className="mt-4 text-xl font-bold">Learning Technology</h3>
              <p className="mt-3 text-base leading-7 text-slate-100">We develop AI-powered learning platforms, VR simulations and mobile learning apps like LumeaNursing and LumeaSkill to make quality education accessible to learners and institutions worldwide.</p>
            </article>
          </div>
          <p className="mt-10 text-center text-lg font-semibold text-white">Our Principle: <span className="text-cerulean">Technology should create opportunity and protect it.</span></p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-[.2em] text-cerulean">OUR PRODUCT BRANDS</p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Four specialisations. One shared purpose.</h2>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {brands.map((brand) => {
            const Icon = brand.icon;
            return <Link key={brand.name} href={brand.href} className="rounded-2xl border border-graphite bg-charcoal p-6 transition hover:-translate-y-1 hover:border-cerulean/50">
              <Icon className="h-9 w-9" style={{ color: brand.color }} />
              <h3 className="mt-5 text-xl font-extrabold text-white">{brand.name}</h3>
              <p className="mt-2 text-sm font-semibold" style={{ color: brand.color }}>{brand.line}</p>
              <p className="mt-3 text-sm leading-6 text-slate-100">{brand.intro}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-white">Explore brand <ArrowRight className="h-4 w-4" /></span>
            </Link>;
          })}
        </div>
      </section>

      <section className="border-t border-graphite bg-charcoal/50">
        <div className="mx-auto max-w-5xl px-4 py-16 text-center sm:px-6">
          <Lightbulb className="mx-auto h-9 w-9 text-cerulean" />
          <h2 className="mt-4 text-3xl font-extrabold">Why LUMEA?</h2>
          <p className="mt-3 text-lg text-slate-100">Intelligent Technology. Trusted Solutions.</p>
          <div className="mt-9 grid gap-5 text-left sm:grid-cols-2">
            {[
              ['Learning & Security Expertise','Cybersecurity solutions and AI-powered learning technologies under one group.'],
              ['Innovation with Purpose','Practical AI, VR and data-driven solutions designed to solve real-world challenges.'],
              ['Industry-Focused Approach','Real-time projects and solutions developed for defence, fintech, MSME, healthcare and education.'],
              ['Accessible Learning','Flexible digital platforms that support learning across devices and borders.'],
              ['Global Perspective','Technology and educational opportunities designed for learners and organisations worldwide.'],
            ].map(([title,desc]) => <article key={title} className="rounded-xl border border-graphite bg-jet p-5"><h3 className="font-bold text-white">{title}</h3><p className="mt-2 text-base leading-7 text-slate-100">{desc}</p></article>)}
          </div>
          <p className="mt-10 text-base font-semibold text-white">LUMEA Group · Kochi, Kerala, India</p>
          <Link href="/contact" className="mt-5 inline-flex items-center gap-2 rounded-full bg-cerulean px-7 py-3.5 font-bold text-jet hover:brightness-110">Get in touch <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>
    </main>
  );
}
