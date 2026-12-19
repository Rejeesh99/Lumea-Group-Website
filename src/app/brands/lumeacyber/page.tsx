import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowUpRight, ArrowRight, ShieldCheck, ScanEye, Network, LockKeyhole,
  BrainCircuit, GraduationCap, Users, Database, Cloud, KeyRound, Bug,
  Eye, CheckCircle2, Activity, Layers3, ChevronRight
} from 'lucide-react';
import { BRANDS } from '@/data/brands';
import { Accordion } from '@/components/ui/Accordion';

export const metadata: Metadata = {
  title: 'LumeaCyber | Cybersecurity, AI & Digital Resilience',
  description: 'Understand digital risk, strengthen security and build practical cyber capability with LumeaCyber.',
};

const capabilities = [
  { n: '01', icon: ScanEye, title: 'Cyber risk discovery', text: 'Understand your digital environment, identify important assets and build a clearer picture of where exposure may exist.' },
  { n: '02', icon: ShieldCheck, title: 'Authorised security assessment', text: 'Scoped vulnerability assessment and security testing, with written authorisation, clear boundaries and actionable reporting.' },
  { n: '03', icon: Network, title: 'Secure systems & architecture', text: 'Review how infrastructure, applications, identities and information connect—and where stronger design can reduce risk.' },
  { n: '04', icon: BrainCircuit, title: 'AI & applied data science', text: 'Explore practical AI and data opportunities with security, privacy, data quality and responsible use considered from day one.' },
  { n: '05', icon: Users, title: 'Security awareness', text: 'Help teams recognise social engineering, handle information safely and make better everyday security decisions.' },
  { n: '06', icon: GraduationCap, title: 'Cybersecurity learning', text: 'Build practical knowledge through applied learning in networks, systems, security fundamentals and digital resilience.' },
];

const signals = [
  { icon: Eye, title: 'People & identity', text: 'Who can access your systems, and should they?' },
  { icon: Bug, title: 'Systems & exposure', text: 'Where could weaknesses create an opening?' },
  { icon: Database, title: 'Information & data', text: 'What matters most, and how is it protected?' },
  { icon: Cloud, title: 'Infrastructure & cloud', text: 'How resilient are the services you depend on?' },
];

const approach = [
  ['01', 'Understand', 'Start with your goals, operating context, assets and concerns.'],
  ['02', 'Assess', 'Agree a proportionate scope and examine the areas that matter.'],
  ['03', 'Prioritise', 'Translate observations into clear risks and practical next steps.'],
  ['04', 'Strengthen', 'Support improvement through informed action and ongoing learning.'],
];

export default function LumeaCyberPage() {
  const brand = BRANDS.cyber;
  return (
    <main className="brand-theme brand-theme--cyber cyber-v3">
      <section className="cv3-hero">
        <div className="cv3-hero-glow" aria-hidden="true" />
        <div className="cv3-shell cv3-hero-grid">
          <div className="cv3-hero-copy">
            <div className="cv3-eyebrow"><span /> CYBERSECURITY · AI · DATA SCIENCE</div>
            <img className="cv3-logo" src={brand.logoWhiteUrl} alt="LumeaCyber" />
            <p className="cv3-tagline">PROTECT YOUR DIGITAL WORLD</p>
            <h1>See the whole picture.<br/><em>Secure what matters.</em></h1>
            <p className="cv3-lede">Digital security is not a single product or a one-time check. It is the ability to understand your environment, make confident decisions and keep moving forward with resilience.</p>
            <div className="cv3-hero-actions">
              <Link href="/contact?brand=cyber" className="cv3-btn">Talk to our team <ArrowUpRight size={17}/></Link>
              <a href="#cv3-capabilities" className="cv3-text-link">Explore capabilities <ArrowRight size={16}/></a>
            </div>
            <div className="cv3-proof"><span><ShieldCheck size={16}/> Responsible security practice</span><span><LockKeyhole size={16}/> Confidential by approach</span></div>
          </div>
          <div className="cv3-hero-art">
            <div className="cv3-art-frame">
              <img src="/images/lumeacyber-hero.webp" alt="Secure digital infrastructure in a data centre" />
              <div className="cv3-art-overlay" />
              <div className="cv3-art-caption"><span>CONNECTED SYSTEMS</span><b>One clear view.<br/>Stronger decisions.</b></div>
              <div className="cv3-art-coordinate">LC / 001 — DIGITAL RESILIENCE</div>
              <div className="cv3-art-orbit cv3-art-orbit-a" /><div className="cv3-art-orbit cv3-art-orbit-b" />
              <div className="cv3-art-node cv3-art-node-a" /><div className="cv3-art-node cv3-art-node-b" /><div className="cv3-art-node cv3-art-node-c" />
            </div>
            <div className="cv3-art-foot"><span>UNDERSTAND RISK</span><span className="cv3-art-line"/><span>BUILD RESILIENCE</span></div>
          </div>
        </div>
        <div className="cv3-hero-bottom"><div className="cv3-shell"><span>CYBER RISK</span><span>SECURE TECHNOLOGY</span><span>RESPONSIBLE AI</span><span>HUMAN CAPABILITY</span></div></div>
      </section>

      <section className="cv3-intro">
        <div className="cv3-shell cv3-intro-grid">
          <div><p className="cv3-kicker">01 / A CLEARER APPROACH TO SECURITY</p><h2>Complex threats.<br/><em>Clear thinking.</em></h2></div>
          <div><p className="cv3-intro-lead">LumeaCyber brings together cybersecurity, artificial intelligence and data science to help organisations understand digital risk and make better-informed technology decisions.</p><p>We start by listening. We learn what matters to your organisation, establish a clear scope and explain the options in language your team can use. The result should be more than a technical report—it should help you decide what to do next.</p><div className="cv3-statement"><span>OUR BELIEF</span><strong>Security should make progress safer—not make progress harder.</strong></div></div>
        </div>
      </section>

      <section className="cv3-risk">
        <div className="cv3-shell">
          <div className="cv3-section-head"><div><p className="cv3-kicker">02 / THE DIGITAL LANDSCAPE</p><h2>Everything is connected.<br/><em>So is the risk.</em></h2></div><p>Security depends on how people, systems, applications and information work together. Looking at them in isolation can leave important gaps unseen.</p></div>
          <div className="cv3-risk-grid">{signals.map((x)=><article key={x.title}><div className="cv3-icon"><x.icon size={21}/></div><h3>{x.title}</h3><p>{x.text}</p><span>RISK AREA <b>↗</b></span></article>)}</div>
        </div>
      </section>

      <section id="cv3-capabilities" className="cv3-capabilities">
        <div className="cv3-shell">
          <div className="cv3-section-head"><div><p className="cv3-kicker">03 / WHAT WE DO</p><h2>Practical capability.<br/><em>Real-world relevance.</em></h2></div><p>Focused support across security, intelligent technology and the people who use it—shaped around your needs and operating context.</p></div>
          <div className="cv3-cap-grid">{capabilities.map((x)=><article key={x.n}><div className="cv3-cap-top"><span>{x.n} / CAPABILITY</span><x.icon size={22}/></div><h3>{x.title}</h3><p>{x.text}</p><div className="cv3-cap-rule"/></article>)}</div>
        </div>
      </section>

      <section className="cv3-framework">
        <div className="cv3-shell cv3-framework-grid">
          <div><p className="cv3-kicker">04 / THINK IN LAYERS</p><h2>Stronger security<br/>starts with the <em>foundations.</em></h2><p>There is no universal checklist that fits every organisation. A useful security view considers the layers that support your operations and how they depend on one another.</p><Link href="/contact?brand=cyber" className="cv3-inline-link">Discuss your environment <ArrowUpRight size={16}/></Link></div>
          <div className="cv3-layer-stack">
            {[['01','Governance & risk','Priorities, responsibilities and critical assets',Layers3],['02','Identity & access','People, devices, permissions and authentication',KeyRound],['03','Infrastructure & cloud','Networks, endpoints, platforms and configuration',Cloud],['04','Applications & information','Software, data flows, privacy and protection',Database],['05','People & response','Awareness, escalation and incident readiness',Users]].map(([n,t,d,I])=>{const Icon=I as typeof Layers3;return <div className="cv3-layer" key={n as string}><span>{n as string}</span><div className="cv3-layer-icon"><Icon size={19}/></div><div><h3>{t as string}</h3><p>{d as string}</p></div><ChevronRight size={17}/></div>;})}
          </div>
        </div>
      </section>

      <section className="cv3-learning">
        <div className="cv3-shell cv3-learning-grid">
          <div><p className="cv3-kicker">05 / PEOPLE ARE PART OF SECURITY</p><h2>Build knowledge.<br/><em>Build resilience.</em></h2><p>Technology alone cannot create a secure organisation. People need the confidence to recognise risks, ask better questions and apply safer practices in their everyday work.</p><p>LumeaCyber supports practical cybersecurity learning for individuals, teams and institutions—connecting core concepts with real-world digital behaviour.</p><Link href="/contact?brand=cyber" className="cv3-btn cv3-btn-secondary">Explore learning with us <ArrowUpRight size={16}/></Link></div>
          <div className="cv3-learning-visual"><div className="cv3-learning-image"><img src="/images/lumeacyber-hero.webp" alt="Digital infrastructure representing cybersecurity learning" /></div><div className="cv3-learning-card"><span>CAPABILITY IS A SECURITY CONTROL</span><strong>Awareness → Understanding → Better decisions</strong></div></div>
        </div>
      </section>

      <section className="cv3-process">
        <div className="cv3-shell"><div className="cv3-section-head"><div><p className="cv3-kicker">06 / HOW WE WORK</p><h2>Clear from the<br/><em>first conversation.</em></h2></div><p>We make the work understandable from the beginning: what is being considered, what is in scope, what will be delivered and what happens next.</p></div><div className="cv3-process-grid">{approach.map(([n,t,d])=><article key={n}><span>{n}</span><div/><h3>{t}</h3><p>{d}</p></article>)}</div></div>
      </section>

      <section className="cv3-trust">
        <div className="cv3-shell cv3-trust-grid"><div><p className="cv3-kicker">07 / TRUST & RESPONSIBILITY</p><h2>Security work<br/>begins with <em>trust.</em></h2><p>Our approach is built around clear expectations, proportionate methods and respect for the people and systems involved.</p></div><div className="cv3-trust-list">{['Written scope and explicit authorisation before any security testing.','Confidential handling of findings and client information.','Plain-language reporting with prioritised, practical recommendations.','Honest limits—no assessment can promise complete security.'].map(x=><div key={x}><CheckCircle2 size={19}/><span>{x}</span></div>)}</div></div>
      </section>

      <section className="cv3-faq"><div className="cv3-shell"><p className="cv3-kicker">08 / QUESTIONS & ANSWERS</p><h2>Good questions deserve<br/><em>clear answers.</em></h2><div className="cv3-faq-box"><Accordion items={brand.faqs} accentColor="#68E4D1"/></div></div></section>

      <section className="cv3-cta"><div className="cv3-cta-glow" aria-hidden="true"/><div className="cv3-shell"><p className="cv3-kicker">START WITH A CLEARER PICTURE</p><h2>Let's make your<br/>digital future <em>stronger.</em></h2><p>Tell us what you are working on. We’ll listen, understand your needs and help identify a sensible next step.</p><div className="cv3-hero-actions"><Link href="/contact?brand=cyber" className="cv3-btn">Talk to LumeaCyber <ArrowUpRight size={17}/></Link><Link href="/brands" className="cv3-text-link">Explore LUMEA Group <ArrowRight size={16}/></Link></div><div className="cv3-cta-foot"><span>LUMEACYBER / PROTECT YOUR DIGITAL WORLD</span><span>CYBERSECURITY · AI · DATA SCIENCE</span></div></div></section>
    </main>
  );
}
