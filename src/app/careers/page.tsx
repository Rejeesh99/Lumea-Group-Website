import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BriefcaseBusiness, GraduationCap, Lightbulb, Users } from 'lucide-react';
import { CONTACT_INFO } from '@/data/brands';

export const metadata: Metadata = {
  title: 'Careers — Grow with LUMEA Group',
  description: 'Explore career and collaboration opportunities with LUMEA Group.',
};

const themes = [
  {
    icon: Lightbulb,
    title: 'Innovation with purpose',
    description: 'Contribute to work across technology, cybersecurity, healthcare learning and global education.',
  },
  {
    icon: GraduationCap,
    title: 'Continuous learning',
    description: 'Build your knowledge, develop practical skills and keep growing professionally.',
  },
  {
    icon: Users,
    title: 'Cross-disciplinary collaboration',
    description: 'Explore opportunities to work with people and teams across LUMEA’s specialist brands.',
  },
];

export default function CareersPage() {
  return (
    <main className="min-h-screen bg-jet px-4 py-20 text-silver sm:px-6 md:py-28">
      <div className="mx-auto max-w-7xl space-y-20">
        <section className="mx-auto max-w-4xl space-y-6 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-cerulean/25 bg-cerulean/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-cerulean">
            <BriefcaseBusiness className="h-4 w-4" /> Careers at LUMEA
          </span>
          <h1 className="font-display text-5xl font-extrabold tracking-tight text-white sm:text-6xl">
            Build what comes <span className="text-cerulean">next.</span>
          </h1>
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Be part of a connected group working across technology, cybersecurity, healthcare learning and global education. Explore the possibility of growing with LUMEA.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <a href={`mailto:${CONTACT_INFO.email}?subject=Career%20Enquiry%20%E2%80%94%20LUMEA%20Group`} className="inline-flex items-center gap-2 rounded-full bg-cerulean px-7 py-3.5 text-sm font-semibold text-jet shadow-glow-blue transition hover:bg-cerulean-400">
              Send a Career Enquiry <ArrowRight className="h-4 w-4" />
            </a>
            <Link href="/about" className="inline-flex items-center gap-2 rounded-full border border-graphite px-7 py-3.5 text-sm font-semibold text-white transition hover:border-cerulean/50 hover:bg-charcoal">
              Discover LUMEA
            </Link>
          </div>
        </section>

        <section className="grid gap-5 md:grid-cols-3">
          {themes.map(({ icon: Icon, title, description }) => (
            <article key={title} className="rounded-2xl border border-graphite bg-charcoal/60 p-7 transition duration-300 hover:-translate-y-1 hover:border-cerulean/40">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-cerulean/10 text-cerulean">
                <Icon className="h-6 w-6" />
              </div>
              <h2 className="mb-3 font-display text-xl font-bold text-white">{title}</h2>
              <p className="text-sm leading-relaxed text-slate-300">{description}</p>
            </article>
          ))}
        </section>

        <section className="mx-auto max-w-4xl rounded-3xl border border-graphite bg-charcoal/70 p-8 text-center sm:p-12">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cerulean">Opportunities</span>
          <h2 className="mt-3 font-display text-3xl font-bold text-white">Interested in working with us?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-300">
            Tell us about your experience, interests and the kind of opportunity you are looking for. You can contact our team directly for information about current or upcoming openings, internships and collaboration opportunities.
          </p>
          <a href={`mailto:${CONTACT_INFO.email}?subject=Career%20Application%20%E2%80%94%20LUMEA%20Group`} className="mt-7 inline-flex items-center gap-2 rounded-full border border-cerulean/50 px-6 py-3 text-sm font-semibold text-cerulean transition hover:bg-cerulean hover:text-jet">
            Contact the LUMEA team <ArrowRight className="h-4 w-4" />
          </a>
          <p className="mt-5 text-xs text-silver/70">Please include your CV or portfolio and mention the LUMEA brand or area you are interested in.</p>
        </section>
      </div>
    </main>
  );
}
