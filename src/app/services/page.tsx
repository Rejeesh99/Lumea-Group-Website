import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ShieldCheck, Cpu, GraduationCap, HeartPulse, Globe2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Services & Solutions | LUMEA Group',
  description: 'Explore LUMEA Group services across cybersecurity, AI and software engineering, healthcare learning, professional skills and international education.',
};

const services = [
  { title: 'Cybersecurity & Digital Risk', description: 'Cyber risk discovery, authorised security assessments, security awareness and practical cybersecurity learning for organisations and institutions.', href: '/solutions/cybersecurity', icon: ShieldCheck, accent: 'text-[#00AEEF]' },
  { title: 'Software, AI & Digital Systems', description: 'Modern software engineering, cloud platforms, applied AI and data solutions designed around practical business and operational needs.', href: '/solutions/technology', icon: Cpu, accent: 'text-sky-400' },
  { title: 'Learning & Human Progress', description: 'Technology-enabled learning across nursing education, professional skills, language development and international study guidance.', href: '/solutions/learning', icon: GraduationCap, accent: 'text-[#FF2E88]' },
  { title: 'Healthcare & Nursing Education', description: 'Digital learning resources, nursing education support and clinical learning experiences through LUMEANURSING.', href: '/brands/lumeanursing', icon: HeartPulse, accent: 'text-teal-400' },
  { title: 'Global Education Guidance', description: 'Student-centred international education information, study pathway guidance and application support through LUMEAGO.', href: '/brands/lumeago', icon: Globe2, accent: 'text-amber-400' },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-jet text-white">
      <section className="relative overflow-hidden border-b border-graphite">
        <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-20" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28">
          <p className="text-sm font-bold uppercase tracking-[.22em] text-cerulean">LUMEA GROUP · SERVICES</p>
          <h1 className="mt-5 max-w-4xl font-display text-4xl font-extrabold leading-tight sm:text-5xl md:text-6xl">Technology and learning solutions built around real needs.</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">Across our specialist brands, LUMEA Group brings together cybersecurity, software and AI, healthcare education, professional skills and global learning pathways.</p>
          <Link href="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-cerulean px-6 py-3.5 text-sm font-bold text-jet transition hover:brightness-110">Discuss a requirement <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Link key={service.title} href={service.href} className="group rounded-3xl border border-graphite bg-charcoal/75 p-7 transition duration-300 hover:-translate-y-1 hover:border-cerulean/50 hover:shadow-[0_20px_55px_rgba(0,174,239,.08)]">
                <Icon className={`h-9 w-9 ${service.accent}`} />
                <h2 className="mt-6 text-xl font-bold text-white">{service.title}</h2>
                <p className="mt-3 min-h-24 text-sm leading-7 text-slate-300">{service.description}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cerulean">Explore service <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
              </Link>
            );
          })}
        </div>
      </section>
      <section className="border-t border-graphite bg-charcoal/50">
        <div className="mx-auto max-w-5xl px-4 py-16 text-center sm:px-6">
          <p className="text-sm font-bold uppercase tracking-[.2em] text-cerulean">ONE CONNECTED GROUP</p>
          <h2 className="mt-3 text-3xl font-extrabold">Find the right LUMEA team for your next step.</h2>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-300">Tell us what you are looking to achieve. We will help direct your enquiry to the appropriate specialist brand.</p>
          <Link href="/contact" className="mt-7 inline-flex items-center gap-2 rounded-full border border-cerulean/50 px-6 py-3 font-semibold text-white hover:bg-cerulean hover:text-jet">Contact LUMEA <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>
    </main>
  );
}
