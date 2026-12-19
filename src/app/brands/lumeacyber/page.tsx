import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowUpRight, ArrowRight, ShieldCheck, ScanEye, Network, LockKeyhole,
  BrainCircuit, GraduationCap, Users, Database, Cloud, KeyRound, Bug,
  Eye, CheckCircle2, Layers3, ChevronRight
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
    <main className="brand-theme brand-theme--cyber cyber-v4">
      <section className="cv4-hero">
        <div className="cv4-hero-glow" aria-hidden="true" />
        <div className="cv4-shell cv4-hero-grid">
          <div className="cv4-hero-copy">
            <div className="cv4-eyebrow"><span /> CYBERSECURITY · AI · DATA SCIENCE</div>
            <span className="cv4-logo-lockup"><img className="cv4-logo" src={brand.logoWhiteUrl} alt="LumeaCyber" /><sup aria-label="Trademark">™</sup></span>
            <p className="cv4-tagline">PROTECT YOUR DIGITAL WORLD</p>
            <h1>See the whole picture.<br/><em>Secure what matters.</em></h1>
            <p className="cv4-lede">Digital security is not a single product or a one-time check. It is the ability to understand your environment, make confident decisions and keep moving forward with resilience.</p>
            <div className="cv4-hero-actions">
              <Link href="/contact?brand=cyber" className="cv4-btn">Talk to our team <ArrowUpRight size={17}/></Link>
              <a href="#cv4-capabilities" className="cv4-text-link">Explore capabilities <ArrowRight size={16}/></a>
            </div>
            <div className="cv4-proof"><span><ShieldCheck size={16}/> Responsible security practice</span><span><LockKeyhole size={16}/> Confidential by approach</span></div>
          </div>
          <div className="cv4-hero-art">
            <div className="cv4-art-frame">
              <img src="/images/cyber-ai-architecture.jpg" alt="Cybersecurity infrastructure with interconnected digital systems" />
              <div className="cv4-art-overlay" /><svg className="cv4-trace" viewBox="0 0 600 520" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="cyberTraceGradient" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#FF6B00"/><stop offset="38%" stopColor="#FF791B"/><stop offset="70%" stopColor="#6F00C8"/><stop offset="100%" stopColor="#38E0F7"/></linearGradient><filter id="cyberTraceGlow"><feGaussianBlur stdDeviation="7"/></filter></defs><path d="M-30 350 C100 350 115 80 250 115 S390 390 640 105" fill="none" stroke="url(#cyberTraceGradient)" strokeWidth="11" opacity=".24" filter="url(#cyberTraceGlow)"/><path d="M-30 350 C100 350 115 80 250 115 S390 390 640 105" fill="none" stroke="url(#cyberTraceGradient)" strokeWidth="2.2" opacity=".92"/><path d="M-20 385 C130 385 145 125 275 150 S410 420 630 145" fill="none" stroke="url(#cyberTraceGradient)" strokeWidth="1.1" opacity=".58"/><rect x="626" y="99" width="7" height="7" fill="#FF6B00"/></svg>
              <div className="cv4-art-caption"><span>CONNECTED SYSTEMS</span><b>One clear view.<br/>Stronger decisions.</b></div>
              <div className="cv4-art-coordinate">LC / 001 — DIGITAL RESILIENCE</div>
              <div className="cv4-art-orbit cv4-art-orbit-a" /><div className="cv4-art-orbit cv4-art-orbit-b" />
              <div className="cv4-art-node cv4-art-node-a" /><div className="cv4-art-node cv4-art-node-b" /><div className="cv4-art-node cv4-art-node-c" />
            </div>
            <div className="cv4-art-foot"><span>UNDERSTAND RISK</span><span className="cv4-art-line"/><span>BUILD RESILIENCE</span></div>
          </div>
        </div>
        <div className="cv4-hero-bottom"><div className="cv4-shell"><span>CYBER RISK</span><span>SECURE TECHNOLOGY</span><span>RESPONSIBLE AI</span><span>HUMAN CAPABILITY</span></div></div>
      </section>

      <section className="cv4-intro">
        <div className="cv4-shell cv4-intro-grid">
          <div><p className="cv4-kicker">01 / A CLEARER APPROACH TO SECURITY</p><h2>Complex threats.<br/><em>Clear thinking.</em></h2></div>
          <div><p className="cv4-intro-lead">LumeaCyber brings together cybersecurity, artificial intelligence and data science to help organisations understand digital risk and make better-informed technology decisions.</p><p>We start by listening. We learn what matters to your organisation, establish a clear scope and explain the options in language your team can use. The result should be more than a technical report—it should help you decide what to do next.</p><div className="cv4-statement"><span>OUR BELIEF</span><strong>Security should make progress safer—not make progress harder.</strong></div></div>
        </div>
      </section>

      <section className="cv4-risk">
        <div className="cv4-shell">
          <div className="cv4-section-head"><div><p className="cv4-kicker">02 / THE DIGITAL LANDSCAPE</p><h2>Everything is connected.<br/><em>So is the risk.</em></h2></div><p>Security depends on how people, systems, applications and information work together. Looking at them in isolation can leave important gaps unseen.</p></div>
          <div className="cv4-risk-grid">{signals.map((x)=><article key={x.title}><div className="cv4-icon"><x.icon size={21}/></div><h3>{x.title}</h3><p>{x.text}</p><span>RISK AREA <b>↗</b></span></article>)}</div>
        </div>
      </section>

      <section id="cv4-capabilities" className="cv4-capabilities">
        <div className="cv4-shell">
          <div className="cv4-section-head"><div><p className="cv4-kicker">03 / WHAT WE DO</p><h2>Practical capability.<br/><em>Real-world relevance.</em></h2></div><p>Focused support across security, intelligent technology and the people who use it—shaped around your needs and operating context.</p></div>
          <div className="cv4-cap-grid">{capabilities.map((x)=><article key={x.n}><div className="cv4-cap-top"><span>{x.n} / CAPABILITY</span><x.icon size={22}/></div><h3>{x.title}</h3><p>{x.text}</p><div className="cv4-cap-rule"/></article>)}</div>
        </div>
      </section>

      <section className="cv4-framework">
        <div className="cv4-shell cv4-framework-grid">
          <div><p className="cv4-kicker">04 / THINK IN LAYERS</p><h2>Stronger security<br/>starts with the <em>foundations.</em></h2><p>There is no universal checklist that fits every organisation. A useful security view considers the layers that support your operations and how they depend on one another.</p><Link href="/contact?brand=cyber" className="cv4-inline-link">Discuss your environment <ArrowUpRight size={16}/></Link></div>
          <div className="cv4-layer-stack">
            {[['01','Governance & risk','Priorities, responsibilities and critical assets',Layers3],['02','Identity & access','People, devices, permissions and authentication',KeyRound],['03','Infrastructure & cloud','Networks, endpoints, platforms and configuration',Cloud],['04','Applications & information','Software, data flows, privacy and protection',Database],['05','People & response','Awareness, escalation and incident readiness',Users]].map(([n,t,d,I])=>{const Icon=I as typeof Layers3;return <div className="cv4-layer" key={n as string}><span>{n as string}</span><div className="cv4-layer-icon"><Icon size={19}/></div><div><h3>{t as string}</h3><p>{d as string}</p></div><ChevronRight size={17}/></div>;})}
          </div>
        </div>
      </section>

      <section className="cv4-learning">
        <div className="cv4-shell cv4-learning-grid">
          <div><p className="cv4-kicker">05 / PEOPLE ARE PART OF SECURITY</p><h2>Build knowledge.<br/><em>Build resilience.</em></h2><p>Technology alone cannot create a secure organisation. People need the confidence to recognise risks, ask better questions and apply safer practices in their everyday work.</p><p>LumeaCyber supports practical cybersecurity learning for individuals, teams and institutions—connecting core concepts with real-world digital behaviour.</p><Link href="/contact?brand=cyber" className="cv4-btn cv4-btn-secondary">Explore learning with us <ArrowUpRight size={16}/></Link></div>
          <div className="cv4-learning-visual"><div className="cv4-learning-image"><img src="/images/home-cyber-infra.jpg" alt="Enterprise data centre infrastructure" /></div><div className="cv4-learning-card"><span>CAPABILITY IS A SECURITY CONTROL</span><strong>Awareness → Understanding → Better decisions</strong></div></div>
        </div>
      </section>

      <section className="cv4-process">
        <div className="cv4-shell"><div className="cv4-section-head"><div><p className="cv4-kicker">06 / HOW WE WORK</p><h2>Clear from the<br/><em>first conversation.</em></h2></div><p>We make the work understandable from the beginning: what is being considered, what is in scope, what will be delivered and what happens next.</p></div><div className="cv4-process-grid">{approach.map(([n,t,d])=><article key={n}><span>{n}</span><div/><h3>{t}</h3><p>{d}</p></article>)}</div></div>
      </section>

      <section className="cv4-trust">
        <div className="cv4-shell cv4-trust-grid"><div><p className="cv4-kicker">07 / TRUST & RESPONSIBILITY</p><h2>Security work<br/>begins with <em>trust.</em></h2><p>Our approach is built around clear expectations, proportionate methods and respect for the people and systems involved.</p></div><div className="cv4-trust-list">{['Written scope and explicit authorisation before any security testing.','Confidential handling of findings and client information.','Plain-language reporting with prioritised, practical recommendations.','Honest limits—no assessment can promise complete security.'].map(x=><div key={x}><CheckCircle2 size={19}/><span>{x}</span></div>)}</div></div>
      </section>

      <section className="cv4-faq"><div className="cv4-shell"><p className="cv4-kicker">08 / QUESTIONS & ANSWERS</p><h2>Good questions deserve<br/><em>clear answers.</em></h2><div className="cv4-faq-box"><Accordion items={brand.faqs} accentColor="#FF6B00"/></div></div></section>

      <section className="cv4-cta"><div className="cv4-cta-glow" aria-hidden="true"/><div className="cv4-shell"><p className="cv4-kicker">START WITH A CLEARER PICTURE</p><h2>Let's make your<br/>digital future <em>stronger.</em></h2><p>Tell us what you are working on. We’ll listen, understand your needs and help identify a sensible next step.</p><div className="cv4-hero-actions"><Link href="/contact?brand=cyber" className="cv4-btn">Talk to LumeaCyber <ArrowUpRight size={17}/></Link><Link href="/brands" className="cv4-text-link">Explore LUMEA Group <ArrowRight size={16}/></Link></div><div className="cv4-cta-foot"><span>LUMEACYBER / PROTECT YOUR DIGITAL WORLD</span><span>CYBERSECURITY · AI · DATA SCIENCE</span></div></div></section>
    </main>
  );
}
